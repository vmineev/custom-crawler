import puppeteer from "puppeteer"

const getHeadLinds = async(teamName)=>{
    
    const browser = await puppeteer.launch({headless:true})

    // 새 페이지 생성
    const page = await browser.newPage()

    //cors 처리 
    await page.setBypassCSP(true)
    try{
        const searchUrl = `https://search.naver.com/search.naver?ssc=tab.news.all&where=news&sm=tab_jum&query=${teamName}`

        await page.goto(
        searchUrl,
        {waitUntil:'networkidle2',
            timeout: 60000
        }
    )

     //데이터 추출하기
    const scrapedData = await page.evaluate(()=>{
        const title = document.querySelectorAll('.sds-comps-text-type-headline1')
        const newsItems = Array.from(title).map(el=>{
            const text = el.innerText
            return {
                title: text? text:'',
                scraped_at: new Date().toISOString()}
        })
        return newsItems
    })
         
   console.log(JSON.stringify(scrapedData))

    }catch(error){
        console.error(JSON.stringify({error: error.message}))
        process.exit(1)
    }finally{
        await browser.close()
    }
    
}

const team = process.argv[2] || '키움 히어로즈'
getHeadLinds(team)