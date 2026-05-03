export const errorMiddleware = (err, req, res, next) => {
    console.log(err);

    const status = res.statusCode !== 200 ? res.statusCode : 500;

    res.statusC(status).json({
        message: err.message || "Internal Server Error.",
        stack: process.env.NODE_ENV === 'production' ? null : err.stack
    })
}