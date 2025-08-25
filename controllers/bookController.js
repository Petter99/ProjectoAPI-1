import books from "../database.js";
import { v4 as uuidv4 } from "uuid";

function getAll(req, res) {
    res.json(books);
}
function create(req, res) {
    const uuid = uuidv4();
    const { title, author, year } = req.body;
    const newBook = { id: uuid, title, author, year };
    books.push(newBook);
    res.status(201).json(newBook);
}


function deleteById(req, res) {
    const { id } = req.params;


    const index = books.findIndex(book => book.id === id);

    const deletedBook = books[index];
    books.splice(index, 1);
    res.status(200).json({
        message: "Libro eliminado correctamente",
        deletedBook: deletedBook
    });

}

function updateById(req, res) {
    const { id } = req.params;
    const { title, author, year } = req.body;

    const index = books.findIndex(book => book.id === id);

    const updatedBook = { id, title, author, year };
    books[index] = updatedBook;
    res.status(200).json({
        message: "Libro actualizado correctamente",
        updatedBook: updatedBook
    });


}

export { getAll, create, deleteById, updateById };