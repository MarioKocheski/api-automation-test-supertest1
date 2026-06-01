
// Pinging if the api works

require('dotenv').config(); 
const request = require('supertest');

const BASE_URL = 'https://api.coingecko.com/api/v3';
const API_KEY = process.env.COINGECKO_API_KEY;

describe ('Coingecko api tests', () => {
    test('Should ping the Api to check status', async () => {
        const response = await request(BASE_URL)
        .get('/ping')
        .set('x-cg-demo-api-key', API_KEY);
        expect(response.status).toBe(200);
  });
});

// Test for checking Bitcoin price 


describe ('Coin price check: ', () => {
    test('Calling the api to check bitcoin price', async () =>{
        const response = await request (BASE_URL)
        .get('/simple/price')
        .query({ ids: 'bitcoin', vs_currencies: 'usd'})
        .set('x-cg-demo-api-key', API_KEY);

        expect(response.status).toBe(200);
        expect(response.body.bitcoin.usd).toBeDefined();
        console.log('The price is: ', response.body.bitcoin.usd);
    });
});

// Test for checking Etherium price with a unique token

describe('Coin price check', () => {
    test('Calling the api to check ethereum token', async () => {
        const address = '0x2260fac5e5542a773aa44fbcfedf7c193bc2c599';
        
        const response = await request(BASE_URL)
            .get('/simple/token_price/ethereum')
            .query({ 
                contract_addresses: address, 
                vs_currencies: 'usd' 
            })
            .set('x-cg-demo-api-key', API_KEY);

        expect(response.status).toBe(200);
        expect(response.body[address]).toBeDefined();
        expect(response.body[address].usd).toBeDefined();
        
        console.log('The Price is: ', response.body[address].usd);
    });
});

// Test for getting the top 20 coins sorting by their market cap 

describe('Coin list chech', () => {
    test('Get the top 20 coins by market cap', async () => {
    const response = await request(BASE_URL)
        .get('/coins/markets')
        .query({ 
            vs_currency: 'usd', 
            order: 'market_cap_desc', 
            per_page: 10,              
            page: 1 
        })
        .set('x-cg-demo-api-key', API_KEY);

    expect(response.status).toBe(200);
    expect(response.body.length).toBe(10);

    response.body.forEach((coin, index) => {
        console.log(`${index + 1}: ${coin.name} - Price: $${coin.current_price}`);
    });
  });
});

// Test for checking if the exchange list request works.

describe ('Exchange list', () => {
    test('Get the first 5 exchanges', async () => {
        const response = await request(BASE_URL)
        .get('/exchanges/')
        .query({
            per_page: 5,
            page: 1
        })
        .set('x-cg-demo-api-key', API_KEY);

        expect(response.status).toBe(200);
        expect(response.body.length).toBe(5);

        response.body.forEach((exchange, index) => {
            console.log(`${index + 1}: ${exchange.id} - Name: ${exchange.name} - Year est. ${exchange.year_established}`);
        });
    });
});
        


    
    





        
