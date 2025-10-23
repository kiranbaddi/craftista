module.exports = 
{
  "version": "1.0.0",	
  "productsApiBaseUri": `http://${process.env.PRODUCTS_HOST}:${process.env.PRODUCTS_PORT}`,
  "recommendationBaseUri": `http://${process.env.RECOMMENDATIONS_HOST}:${process.env.RECOMMENDATIONS_PORT}`,
  "votingBaseUri": `http://${process.env.VOTING_HOST}:${process.env.VOTING_PORT}`
}