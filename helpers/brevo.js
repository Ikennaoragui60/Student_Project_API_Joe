
const {BrevoClient} = require("@getbrevo/brevo")

const brevo = new BrevoClient({
    apiKey:process.env.brevoKey
})

exports.sendEmail = async(something)=>{
    try {
await brevo.transactionalEmails.sendTransacEmail({

to:[{email:something.email}],
subject:something.subject,
textContent:something.textContent,
sender:{
    email:"joshua@the-curve.africa",
    name:"Joshua"
}


})


        
    } catch (error) {
       console.log(error) 
    }
}