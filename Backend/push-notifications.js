const webpush=require('web-push');
webpush.setVapidDetails("mailto:akankshathakare55@gmail.com", "BEFlKcOmoeHYk39LLl_rmd5d3hneSVmlfz6AAuL59ifqhhC1ux4sAB0BTqOhLwv3FZKoOJ2xVM08ImTvNGm7VbA","WPrnCFjAhoD0ZllT5n2c-P5ydvV8BziFV3uNcyJN_jM" );
webpush.sendNotification(subscription, JSON.stringify({title:"Hello", body:"Push Test!"}))