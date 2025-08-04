// Admin Controller
export const adminPage = (req, res) => {
  const page = req.params.page;
  res.render("admin/Admin", { page });
};


const adminController = {
    adminPage,
}

export default adminController; 