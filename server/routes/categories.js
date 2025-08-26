const {Category}=require('../models/category');
const express=require('express');
const router=express.Router();
const pLimit=require('p-limit');
const cloudinary=require('cloudinary').v2;
cloudinary.config({
    cloud_name:process.env.cloudinary_Config_Cloud_Name,
    api_key:process.env.cloudinary_Config_api_key,
    api_secret:process.env.cloudinary_Config_api_secret
});
router.get(`/`, async(req, res)=>{
    try{
        const page=parseInt(req.query.page) || 1;
        const perPage=10;
        const totalPosts=await Category.countDocuments();
        const totalPages=Math.ceil(totalPosts/perPage);
        if ( page > totalPages ){
         return res.status(404).json({message:"Page not found"})
        }
     
    const categoryList= await Category.find()
       .skip((page-1)*perPage)
       .limit(perPage)
       .exec();
    if (!categoryList){
        res.status(500).json({success:false})
    }
    return res.status(200).json({
        "categoryList":categoryList,
        "totalPages":totalPages,
        "page":page
    });
    res.send(categoryList);
}catch(error){
    res.status(500).json({success:false})
}
});
router.get('/:id',async(req,res)=>{
    
    const category=await Category.findById(req.params.id);
    if (!category){
        res.status(500).json({ message: 'The category with the given ID was not found.'})
    }
    return res.status(200).send(category);

});
router.delete('/:id',async(req,res)=>{
    const deletedUser=await Category.findByIdAndDelete(req.params.id);
    if (!deletedUser){
        res.status(404).json({ message: ' category not found.', success:false
        })
    }
    res.status(200).json({
        success:true,
        message:'Category deleted!'
    })
});
router.post('/create',async(req,res)=>{
    const limit=pLimit(2);
    const imagesToUpload=req.body.images.map((image)=>{
        return limit(async()=>{
            const result=await cloudinary.uploader.upload(image);
            return result;
        })
    });
    const uploadStatus=await Promise.all(imagesToUpload);
    const imgurl=uploadStatus.map((item)=>{
        return item.secure_url;
    })
    if (!uploadStatus){
        return res.status(500).json({
            error:"images cannot upload",
            status:false
        })
    }
    let category=new Category({
        name:req.body.name,
        images:imgurl,
        color:req.body.color
    });
    if (!category){
        return res.status(500).json({
            error:err,
            status:false
        })
    }
    category=await category.save();
    res.status(201).json(category);
});
router.put('/:id',async(req,res)=>{
    const limit=pLimit(2);
    const imagesToUpload=req.body.images.map((image)=>{
        return limit(async()=>{
            const result=await cloudinary.uploader.upload(image);
            return result;
        })
    });
    const uploadStatus=await Promise.all(imagesToUpload);
    const imgurl=uploadStatus.map((item)=>{
        return item.secure_url;
    })
    if (!uploadStatus){
        return res.status(500).json({
            error:"images cannot upload",
            status:false
        })
    }
    const category=await Category.findByIdAndUpdate(req.params.id,
        {
            name:req.body.name,
            images:imgurl,
            color:req.body.color
        
        },
        {new:true}
    )
        if (!category){
            return res.status(500).json({
                erroe:"images cannot upload",
                status:false
            })
        }
        res.send(category);

    });
module.exports=router;