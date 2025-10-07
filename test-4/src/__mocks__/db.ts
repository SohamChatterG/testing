import { vi } from "vitest"
import { mockDeep } from 'vitest-mock-extended'
import { PrismaClient } from "../generated/prisma"
// export const prismaClient = {
//     request: {
//         create: vi.fn()
//     }
// }
// but the above code requires us to write each method for prrismaClient and thus requires a lot of manual labour

// thus we use deep mocking so that vitest automatically understand all the keys it needs to mock for different schemas in the db

export const prismaClient = mockDeep<PrismaClient>() // thids single line replaces the above commented code
// now we can use prismaClient.request.create, prismaClient.request.delete, prismaClient.user.create, prismaClient.post.create etc without manually writing them all