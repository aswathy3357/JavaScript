import {test,expect} from '@playwright/test'

test.describe('Annotation demo group',()=>{

test('TC1', async ({page})=>{

console.log("TC1 call")
})


test.fixme('TC2', async ({page})=>{

console.log("TC2 call")
})


test('TC3', async ({page})=>{

console.log("TC3 call")
test.slow()
})


test.fail('TC4', async ({page})=>{

console.log("TC4 call")
expect (2+2).toBe(5)
})

})
