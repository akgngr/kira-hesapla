export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { url } = body

  if (typeof url !== 'string') {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid URL',
    })
  }

  // In a real-world scenario, you would use a library like Cheerio to parse the HTML.
  // Due to the limitations of the environment, we will simulate the scraping process.
  console.log(`Scraping URL: ${url}`)

  // Simulate finding the rent on the page
  const rent = Math.floor(Math.random() * 5000) + 1000 // Random rent between 1000 and 6000

  return { rent }
})
