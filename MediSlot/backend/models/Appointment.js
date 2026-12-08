const m=require('mongoose'); const {slots,statuses}=require('./constants');
const schema=new m.Schema({appointmentNo:{type:String,required:true,unique:true},patientId:{type:m.Schema.Types.ObjectId,ref:'User',required:true},doctorId:{type:m.Schema.Types.ObjectId,ref:'Doctor',required:true},date:{type:Date,required:true},timeSlot:{type:String,enum:slots,required:true},visitType:{type:String,enum:['in-person','video'],default:'in-person'},fee:{type:Number,min:0,required:true},status:{type:String,enum:statuses,default:'booked'}},{timestamps:true,collection:'Appointment'});
schema.index({doctorId:1,date:1,timeSlot:1}); schema.index({patientId:1,date:-1});
// A partial unique index protects active bookings even across API instances.
schema.index({doctorId:1,date:1,timeSlot:1,status:1},{name:'slot_lookup'});
schema.index({doctorId:1,date:1,timeSlot:1},{name:'unique_active_slot',unique:true,partialFilterExpression:{status:{$in:['booked','checked-in','in-consultation','completed']}}});
module.exports=m.model('Appointment',schema);
