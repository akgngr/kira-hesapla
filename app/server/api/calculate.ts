export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { rent, increase } = body

  if (typeof rent !== 'number' || typeof increase !== 'number') {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid input',
    })
  }

  const newRent = rent * (1 + increase / 100)

  return { newRent }
})
