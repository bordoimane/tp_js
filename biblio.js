let books=[
{id:1,titre:"Clean Code",auteur:"R.Martin",prix:250,stock:12},
{id:2,titre:"You d'ont know JS",auteur:"Kyle Simpson",prix:180,stock:5},
{id:3,titre:"Eloquent js",auteur:"Marjin Harverbeke",prix:150,stock:0}
];

function addBook(titre,auteur,prix,stock)
{
 //let max=books.lenght+1;
 let max=0;
 for(let i=0;i<books.length;i++)
 {
    if(max<books[i].id)
    {max=books[i].id+1;}

 }
 livre={
     id:max,
     titre:titre,
     auteur:auteur,
     prix:prix,
     stock:stock
 }
 books.push(livre)

}

function getBookBYAuthor(auteur)
{
    /*for(let i=0;i<books.length;i++)
    {
        if(books[i].auteur==auteur)
        {
            console.log(books[i].titre);
        }
    }*/

    let book=books.filter(livre=>livre.auteur==auteur);
    for(let i=0;i<book.length;i++)
    {
        console.log(book[i].titre);
    }
}

function valeurStock()
{
let s=0;
for(let i=0;i<books.length;i++)
{
    s+=books[i].prix*books[i].stock;
}
console.log("la somme total",s);
 }

function updateStock(id,newStock)
{
   for(let i=0;i<books.length;i++)
    {
        if(books[i].id==id)
        {
            books[i].stock=newStock;
            break;
        }
}
} 
function sortByPrice() {
  books.sort((a, b) => a.prix - b.prix);
  console.log(books);
}