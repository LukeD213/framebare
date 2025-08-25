var http =require('http');
var server = http.createServer(function(req,res){
    url=req.url;
    switch (url) {
        case '/cu':
            res.end('C :)')
            break;
        case '/es':
            res.end('E')
            break;
        case '/pe':
            res.end('C :)')
            break;
        case '/ex':
            res.end('E')
            break;
        case '/cul':
            res.end('Cul')
            break;
        default:
            res.end('>:(')
            break;
    }
})
server.listen(3000)