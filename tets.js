
let panier=[
{nom:"TV",prix:120},
{nom:"TABLETE",prix:120},
{nom:"TELEPHONE",prix:120},
{nom:"PC",prix:120}


];

function addItem(nom,prix)
{
    Item={
        nom:nom,
        prix:prix
    }
    panier.push(Item);
}
g

function removeItem(nom)
{
    /*for(let i=0;i<panier.length;i++)
    {
        if(panier[i].nom===nom)
         { 
            panier.slice(i,1);
          }
    }*/
      panier=panier.filter(panier=>panier.nom!==nom);



}

function total()
{
    let s=0;
    for(let i=0;i<panier.lenght;i++)
        s+=panier.prix[i];
    console.log("le total:",s);
}
function list()
{
    for(let i=0;i<panier.length;i++)
    {
        console.log("le panier numero ",i);
        console.log("le nom est:",panier[i].nom,"le prix :",panier[i].prix );
     }
}