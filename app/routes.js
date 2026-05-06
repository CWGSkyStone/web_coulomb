import router from 'express';

const routes = router();

routes.get('/products', (req, res) => {
    res.json({msg : 'Termék(ek) lekérdezve'});
});
routes.post('/products', (req, res) => {
    res.json({msg : 'Termék(ek) hozzáadva'});
});
routes.put('/products', (req, res) => {
    res.json({msg : 'Termék(ek) módositva (PUT)'});
});
routes.patch('/products', (req, res) => {
    res.json({msg : 'Termék(ek) módositva (PATCH)'});
});
routes.delete('/products', (req, res) => {
    res.json({msg : 'Termék(ek) törölve'});
});


routes.get('/users', (req, res) => {
    res.json({msg : 'Itt lesznek a felhasználók'});
});

export default routes;
