import {test,expect} from '@playwright/test';

test ("Download File @File", async({page})=>{

    await page.goto("https://demoqa.com/upload-download")
    const downloadBtn = page.locator('#downloadButton')
    

    const [downloadFile] = await Promise.all([

        page.waitForEvent("download"),
        downloadBtn.click()
    ])

    await downloadFile.saveAs("C:\\Users\\admin\\Downloads\\samplefile1.jpeg")

    await page.waitForTimeout(3000)
})

test("Upload file @File", async({page})=>{

    await page.goto("https://demoqa.com/upload-download")
    const uploadBtn = page.locator("#uploadFile")
    await uploadBtn.setInputFiles('C:\\Users\\admin\\Downloads\\samplefile1.jpeg')



    await page.waitForTimeout(3000)
})

test("Upload my excel file", async({page})=>{

    await page.goto("https://demoqa.com/upload-download")
    const myuploadBtn = page.locator("#uploadFile")
    await myuploadBtn.setInputFiles("C:\\Users\\admin\\Documents\\StudentData.xlsx")

    await page.waitForTimeout(3000)
})


test ("Upload pdf file", async({page})=>{

    await page.goto("https://tiiny.host/pdf-upload/")
    const uploadFileBtn = page.getByTestId("TiinyUpload-input-upload-file")
    await uploadFileBtn.setInputFiles('C:\\Users\\admin\\Downloads\\samplefile1.jpeg')



    await page.waitForTimeout(3000)
})