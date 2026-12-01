// Keep uploads small enough for the hosted catalogue and remove device photo metadata.
export function photoUpload(form, target, api, audience) {
  const input = form.querySelector('[name="'+target+'"]');
  if (!input) return;
  const label = document.createElement("label");
  label.textContent = target === "photoUrls" ? "Add photos from device" : "Choose a photo from device";
  const picker=document.createElement("input"), status=document.createElement("small");
  picker.type="file"; picker.accept="image/jpeg,image/png,image/webp"; picker.multiple=target==="photoUrls";
  status.setAttribute("role","status"); label.append(picker,status); input.closest("label").after(label);
  picker.onchange=async()=>{
    const submit=form.querySelector('button[type="submit"],button.btn');
    picker.disabled=true; if(submit) submit.disabled=true;
    try {
      const files=Array.from(picker.files);
      if (files.length>12) throw Error("Choose up to 12 photos.");
      const uploaded=[];
      for(const file of files) {
        status.textContent="Uploading "+file.name+"…";
        const url=URL.createObjectURL(file);
        try {
          const img=new Image(); img.src=url; await img.decode();
          const scale=Math.min(1,1100/Math.max(img.width,img.height));
          const canvas=document.createElement("canvas"); canvas.width=Math.max(1,Math.round(img.width*scale)); canvas.height=Math.max(1,Math.round(img.height*scale));
          canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
          let data=canvas.toDataURL("image/webp",.80);
          if(data.length>470000) data=canvas.toDataURL("image/webp",.52);
          if(!data.startsWith("data:image/webp;base64,") || data.length>480000) throw Error("Select a smaller JPEG, PNG or WebP photo.");
          const result=await api("/api/manage/media",{audience:audience(),base64:data.split(",")[1]});
          uploaded.push(result.url);
        } finally {URL.revokeObjectURL(url);}
      }
      input.value=target==="photoUrls"?[input.value.trim(),...uploaded].filter(Boolean).join("\n"):uploaded[0]||input.value;
      status.textContent="Photo ready. Save changes to publish.";
    } catch(err){status.textContent=err.message;}
    finally{picker.value="";picker.disabled=false;if(submit)submit.disabled=false;}
  };
}
