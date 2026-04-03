// * Dot ENV Config
import dotenv from 'dotenv'
dotenv.config()

// * Configs Imports
import { ENV } from '@/config/env'

// * Library Imports
import express from 'express'

// * Files Imports
import { captureResponse, httpLogger } from '@/middleware/logger.middleware'
import { errorHandler } from '@/middleware/error.middleware'

import { asyncHandler } from '@/utilities/errorAndLogger/asyncHandler'
import { AppError } from '@/utilities/errorAndLogger/errorMessage'

const app = express()

// * App Use
app.use(captureResponse);
app.use(httpLogger)

app.get(
  '/',
  asyncHandler(async (_req, _res) => {
    throw new AppError('User not found', 400)
  })
)

app.get('/health', (req, res) => {
  res.send('Running')
})

app.use(errorHandler);

app.listen(ENV.PORT, () => {
  console.log(`Server is running on ${ENV.PORT}`)
})
