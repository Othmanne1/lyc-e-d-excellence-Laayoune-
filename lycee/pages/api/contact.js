export default async function handler(req,res){
  if(req.method !== 'POST') return res.status(405).end()
  const data = req.body
  // In production: save to Supabase or Firebase here
  console.log('Contact form received', data)
  return res.status(200).json({status:'ok'})
}
