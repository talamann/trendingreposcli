import { error, time } from 'node:console';
import { createServer } from 'node:http';
import { env } from 'node:process';
//no need to create a server
function addDays(date, days) {
   return new Date(date - days * 86400000).toISOString().slice(0, 10);
}

function addWeeks(date, weeks) {
    return addDays(date, weeks * 7);
}
function addMonth(date,month){
    return addDays(date,month * 30);
}
function addYears(date,year){
    return addDays(date,365);
}
export async function getTopRepos(duration,limit){
    let date = new Date();

    if(isNaN(limit)){
       return error("Limit must be a number"+ limit)
    }
    switch (duration.toUpperCase()){
        case 'MONTH':
            date = addMonth(date,1);
            break;
        case 'DAY':
            date = date; //redundant
            break;
        case 'YEAR':
            date = addYears(date,1);
            break;
        case 'WEEK':
            date = addWeeks(date,1);
            break;
        case '':
            date = addWeeks(date,1);
            break;
        default:
            return error('Invalid duration');               
    }
    const response = await fetch(`https://api.github.com/search/repositories?q=created:>${date}&sort=stars&order=desc&per_page=${limit}`, {
    method: 'GET',
    headers: { 
      'X-GitHub-Api-Version': '2022-11-28',
      'Accept':'application/vnd.github+json'
    },
    }).catch((error) => {
        return error(error);
    })
    .then((res)=>res.json())
    .then((repos)=>{
        let formattedRepos = [];
        const items = repos.items;
        for (let i = 0; i < items.length;i++){
              formattedRepos.push({
              name: items[i].full_name,
              url: items[i].html_url,
              description: items[i].description,
              language: items[i].language,
              stars: items[i].stargazers_count,
              })
        } 
        return formattedRepos;
    })
    const repos = await response;
    return repos;
}
