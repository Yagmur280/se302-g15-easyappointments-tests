const stamp = Date.now().toString(36);

 export function newCustomer() {
    return {
     firstName: 'Name' + stamp,
     lastName: 'LastName',
     email: 'ya.'+ stamp +'@gmail.com',
     phone:'545-111-11-11',
     notes:'This is test. Do not confirm.', }; }

 export const missingFieldCases = [
     { field: 'first name', change: {firstName: '' } },
     { field: 'last name', change: {lastName: '' } },
     { field: 'e-mail', change: {email: '' }},
     { field: 'phone', change: {phone: '' } }, ];

 export const invalidEmails= [
     { description: 'no @ sign', email:'testmailgmail.com' },
     { description: 'nothing after the @', email:'user@' },
     { description: 'nothing before the @', email:'@gmail.com' },
     { description: 'space in the address',email:'user name@gmail.com' }, ];