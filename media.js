'use strict';
const editorialEntities = [
  {
    "name": "Sundar Pichai",
    "aliases": [
      "Sundar Pichai",
      "Pichai"
    ],
    "images": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Sundar_Pichai.jpg/500px-Sundar_Pichai.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Sundar_Pichai.jpg",
        "alt": "Sundar Pichai (2014)",
        "credit": "Maurizio Pesce / Wikimedia Commons",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
        "kind": "Executive photograph"
      }
    ],
    "person": true,
    "strict": false
  },
  {
    "name": "Brian Chesky",
    "aliases": [
      "Brian Chesky",
      "Chesky"
    ],
    "images": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Brian_Chesky_2025.jpg/500px-Brian_Chesky_2025.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Brian_Chesky_2025.jpg",
        "alt": "Brian Chesky (2025)",
        "credit": "Celeste Sloman / Wikimedia Commons",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "kind": "Executive photograph"
      }
    ],
    "person": true,
    "strict": false
  },
  {
    "name": "Dara Khosrowshahi",
    "aliases": [
      "Dara Khosrowshahi",
      "Khosrowshahi"
    ],
    "images": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Dara_Khosrowshahi_Uber_(1).jpg/500px-Dara_Khosrowshahi_Uber_(1).jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Dara_Khosrowshahi_Uber_(1).jpg",
        "alt": "Dara Khosrowshahi (2024)",
        "credit": "LuchoCR / Wikimedia Commons",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "kind": "Executive photograph"
      }
    ],
    "person": true,
    "strict": false
  },
  {
    "name": "LinkedIn",
    "aliases": [
      "LinkedIn"
    ],
    "images": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/LinkedIn_Headquarters_Sunnyvale.jpg/500px-LinkedIn_Headquarters_Sunnyvale.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:LinkedIn_Headquarters_Sunnyvale.jpg",
        "alt": "LinkedIn headquarters, Sunnyvale (2017)",
        "credit": "LPS.1 / Wikimedia Commons",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "Headquarters photograph"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/0/01/LinkedIn_Logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:LinkedIn_Logo.svg",
        "alt": "LinkedIn logo",
        "credit": "LinkedIn / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Google",
    "aliases": [
      "Google",
      "Googleplex",
      "Google Ads",
      "Google Search",
      "Google Maps",
      "Alphabet Inc",
      "Alphabet"
    ],
    "images": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Googleplex_HQ.jpg/500px-Googleplex_HQ.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Googleplex_HQ.jpg",
        "alt": "Googleplex (2016)",
        "credit": "The Pancake of Heaven! / Wikimedia Commons",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "kind": "Headquarters photograph"
      },
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Google_2015_logo.svg",
        "alt": "Google (2015 brand) logo",
        "credit": "Google (2015 brand) / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Airbnb",
    "aliases": [
      "Airbnb"
    ],
    "images": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Airbnb_Logo_B%C3%A9lo.jpg/500px-Airbnb_Logo_B%C3%A9lo.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Airbnb_Logo_B%C3%A9lo.jpg",
        "alt": "Airbnb Bélo logo",
        "credit": "Airbnb / Wikimedia Commons",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Uber",
    "aliases": [
      "Uber",
      "Uber Eats"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/62/Uber_logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Uber_logo.svg",
        "alt": "Uber logo",
        "credit": "Uber / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Booking Holdings",
    "aliases": [
      "Booking Holdings",
      "Booking.com"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Booking.com_Logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Booking.com_Logo.svg",
        "alt": "Booking.com logo",
        "credit": "Booking.com / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Expedia",
    "aliases": [
      "Expedia",
      "Expedia Group"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/42/Expedia_Inc._logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Expedia_Inc._logo.svg",
        "alt": "Expedia (historical brand) logo",
        "credit": "Expedia (historical brand) / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Duolingo",
    "aliases": [
      "Duolingo"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/1/15/Duolingo_logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Duolingo_logo.svg",
        "alt": "Duolingo logo",
        "credit": "Duolingo / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Eventbrite",
    "aliases": [
      "Eventbrite"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Eventbrite_Logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Eventbrite_Logo.svg",
        "alt": "Eventbrite logo",
        "credit": "Eventbrite / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Meetup",
    "aliases": [
      "Meetup"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/3/34/Meetup_Logo1.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Meetup_Logo1.svg",
        "alt": "Meetup logo",
        "credit": "Meetup / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": true
  },
  {
    "name": "Meta",
    "aliases": [
      "Meta Platforms",
      "Meta",
      "Facebook"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Meta_Platforms_logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Meta_Platforms_logo.svg",
        "alt": "Meta Platforms logo",
        "credit": "Meta Platforms / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": true
  },
  {
    "name": "Microsoft",
    "aliases": [
      "Microsoft"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_(2012).svg",
        "source": "https://commons.wikimedia.org/wiki/File:Microsoft_logo_(2012).svg",
        "alt": "Microsoft logo",
        "credit": "Microsoft / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "YouTube",
    "aliases": [
      "YouTube"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg",
        "source": "https://commons.wikimedia.org/wiki/File:YouTube_Logo_2017.svg",
        "alt": "YouTube logo",
        "credit": "YouTube / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "TikTok",
    "aliases": [
      "TikTok"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/7/7f/TikTok_Logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:TikTok_Logo.svg",
        "alt": "TikTok logo",
        "credit": "TikTok / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Luis von Ahn",
    "aliases": [
      "Luis von Ahn",
      "von Ahn"
    ],
    "images": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Duolingo.jpg/500px-Duolingo.jpg",
        "source": "https://commons.wikimedia.org/wiki/File:Duolingo.jpg",
        "alt": "Luis von Ahn (2013)",
        "credit": "Adrián Cerón / Wikimedia Commons",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "kind": "Executive photograph"
      }
    ],
    "person": true,
    "strict": false
  },
  {
    "name": "Instagram",
    "aliases": [
      "Instagram"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/95/Instagram_logo_2022.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Instagram_logo_2022.svg",
        "alt": "Instagram logo",
        "credit": "Instagram / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Tripadvisor",
    "aliases": [
      "Tripadvisor"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/7/73/Tripadvisor_2025_Logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Tripadvisor_2025_Logo.svg",
        "alt": "Tripadvisor logo",
        "credit": "Tripadvisor / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Pinterest",
    "aliases": [
      "Pinterest"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/3/35/Pinterest_Logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Pinterest_Logo.svg",
        "alt": "Pinterest logo",
        "credit": "Pinterest / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Netflix",
    "aliases": [
      "Netflix"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Netflix_logo.svg",
        "alt": "Netflix logo",
        "credit": "Netflix / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Spotify",
    "aliases": [
      "Spotify"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/b/bd/2024_Spotify_Logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:2024_Spotify_Logo.svg",
        "alt": "Spotify logo",
        "credit": "Spotify / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Amazon",
    "aliases": [
      "Amazon"
    ],
    "images": [
      {
        "url": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        "source": "https://commons.wikimedia.org/wiki/File:Amazon_logo.svg",
        "alt": "Amazon logo",
        "credit": "Amazon / Wikimedia Commons",
        "license": "Public domain (Commons)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-textlogo",
        "kind": "Company logo"
      }
    ],
    "person": false,
    "strict": false
  },
  {
    "name": "Live Nation",
    "aliases": [
      "Live Nation"
    ],
    "images": [],
    "person": false,
    "strict": false
  },
  {
    "name": "Partiful",
    "aliases": [
      "Partiful"
    ],
    "images": [],
    "person": false,
    "strict": false
  },
  {
    "name": "Fever",
    "aliases": [
      "Fever"
    ],
    "images": [],
    "person": false,
    "strict": true
  },
  {
    "name": "Polarsteps",
    "aliases": [
      "Polarsteps"
    ],
    "images": [],
    "person": false,
    "strict": false
  },
  {
    "name": "Wanderlog",
    "aliases": [
      "Wanderlog"
    ],
    "images": [],
    "person": false,
    "strict": false
  },
  {
    "name": "Geocaching",
    "aliases": [
      "Geocaching"
    ],
    "images": [],
    "person": false,
    "strict": true
  },
  {
    "name": "Beli",
    "aliases": [
      "Beli"
    ],
    "images": [],
    "person": false,
    "strict": true
  },
  {
    "name": "Snapchat",
    "aliases": [
      "Snapchat",
      "Snap Inc"
    ],
    "images": [],
    "person": false,
    "strict": false
  },
  {
    "name": "Apple",
    "aliases": [
      "Apple Inc",
      "Apple"
    ],
    "images": [],
    "person": false,
    "strict": true
  },
  {
    "name": "Salesforce",
    "aliases": [
      "Salesforce"
    ],
    "images": [],
    "person": false,
    "strict": false
  },
  {
    "name": "OpenAI",
    "aliases": [
      "OpenAI"
    ],
    "images": [],
    "person": false,
    "strict": false
  },
  {
    "name": "Threads",
    "aliases": [
      "Threads"
    ],
    "images": [],
    "person": false,
    "strict": true
  }
];

// Match only the headline, never a publisher name or the company selected in the watchlist.
// Case-sensitive matching for common words avoids e.g. fever symptoms or meta descriptions.
function matchedEntities(headline){
  const text=String(headline||'').normalize('NFKC');
  return editorialEntities.map(entity=>{
    let hits=[];
    for(const alias of entity.aliases){
      const escaped=alias.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      const regex=new RegExp('(?:^|[^\\p{L}\\p{N}])('+escaped+')(?![\\p{L}\\p{N}])',entity.strict?'u':'iu');
      const m=regex.exec(text);
      if(m&&(!entity.strict||alias.includes(' ')||!new RegExp('^(?:'+escaped+' (?:symptoms|description|tag|fruit|juice|needle|of|temperature|threads of))','i').test(text.slice(m.index+m[0].length-m[1].length))))hits.push({position:m.index+m[0].length-m[1].length,length:alias.length});
    }
    if(!hits.length)return null;
    hits.sort((a,b)=>a.position-b.position||b.length-a.length);
    return {...entity,...hits[0]};
  }).filter(Boolean).sort((a,b)=>a.position-b.position||b.length-a.length);
}
function secureImageURL(value){
  try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';}catch{return '';}
}
function resolveStoryMedia(story,options={}){
  const entities=matchedEntities(story.title), primary=entities.find(e=>e.person)||entities[0];
  const candidates=[];
  const articleImage=secureImageURL(story.image);
  if(options.publisher&&articleImage)candidates.push({url:articleImage,alt:'Publisher preview for '+story.title,source:story.url,credit:story.publisher||'Original publisher',kind:'Publisher preview',license:'Publisher rights; permission required'});
  if(options.entities&&primary){candidates.push(...primary.images);if(primary.person){const parent={"Sundar Pichai":"Google","Brian Chesky":"Airbnb","Dara Khosrowshahi":"Uber","Luis von Ahn":"Duolingo"}[primary.name];const related=entities.find(e=>e.name===parent);if(related)candidates.push(...related.images);}}
  return {primary:primary?.name||'',entities:entities.map(e=>e.name),candidates};
}
if(typeof module!=='undefined'&&module.exports)module.exports={matchedEntities,resolveStoryMedia,editorialEntities};
