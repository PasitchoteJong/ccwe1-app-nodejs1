import http from 'http';
import dayjs from 'dayjs';
import os from 'os';
import fs from 'fs/promises';

const server = http.createServer(async (req, res) => {
    // console.log(req.url)

    const urlobj = new URL(req.url, `heep://localhost:3000`);
    console.log(urlobj)

    if (req.url === '/') {
        res.end('hello, this is my Node.js');
    } else if (req.url === '/about') {

        try {
            const data = await fs.readFile('./data/about.txt', 'utf-8') // ทำ path txt
            res.end(data);
        } catch (error) {
            res.writeHead(404);
            res.end('File not found');
        }
    } else if (req.url === '/json') {

        try {
            const data = await fs.readFile('./data/data.json', 'utf-8')
            res.writeHead(200, { 'Content-Type': 'application/json' })
            res.end(data);
        } catch (error) {
            res.writeHead(404);
            res.end('File not found');
        }


    } else if (req.url === '/date') {
        res.end(`Today is ${dayjs().format('DD-MM-YYYY')}`);
    } else if (req.url === '/os') {
        res.end(`Your OS is: ${os.platform()}`);
    } else if (req.url.startsWith('/name')) { // Dynamic Response
        // console.log(req.url.split('/'));
        const name = req.url.split('/')[2];
        res.end(`Name is ${name}`);
    } else if (req.url.startsWith('/greet')) {
        const name = urlobj.searchParams.get('name');
        const age = urlobj.searchParams.get('age');
        res.end(`Greet, ${name || 'none'} ${age}`)
    } else if (req.url.startsWith('/sum')) {
        const a = +urlobj.searchParams.get('a');
        const b = +urlobj.searchParams.get('b');
        if (a && b) {
            res.end(`Sum: ${a + b}`)
            //} else if(inNan(a) || inNan(b)){
            //    res.end(`Please provide Number`)
        } else {
            res.writeHead(400);
            res.end(`Please provide both a and b`)
            // console.log(a)
        }

    } else {
        res.writeHead(404);
        res.end('404 Not Found');
    }


});


server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});