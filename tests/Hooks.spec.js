import {test,expect} from '@playwright/test'

test.describe('Hooks Group Test',()=>{

test.beforeAll('Before All Hooks', ()=>{
    console.log("Before-all runs once before all tests")
})

test.beforeEach('Before Each Hooks',()=>{
    console.log("Before-Each runs before each test")
})

test('TC1',async ({page})=>{
 console.log("Executing TC1")
})

test('TC2',async ({page})=>{
 console.log("Executing TC2")
})

test.afterEach('After Each Hooks',()=>{
 console.log("After-Each runs after each test")

})

test.afterAll('After All Hooks', ()=>{
    console.log("After-All runs once after all tests")
})

})