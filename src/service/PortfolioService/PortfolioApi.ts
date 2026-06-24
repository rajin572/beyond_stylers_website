import { clientFetch } from "@/lib/clientFetch";

export const submitContactForm = async (data: {
    name: string;
    email: string;
    phoneNumber?: string;
    message: string;
}) => {
    const res = await clientFetch("/setting/contact-us", {
        method: "POST",
        body: JSON.stringify(data),
    });
    return res.json();
};

export const toggleLike = async (portfolioId: string) => {
    const res = await clientFetch(`/portfolio-likes/toggle-like/${portfolioId}`, { method: "POST" });
    return res.json();
};

export const getComments = async (portfolioId: string, page = 1) => {
    const res = await clientFetch(`/portfolio-comments/${portfolioId}?page=${page}`);
    return res.json();
};

export const postComment = async (portfolioId: string, comment: string) => {
    const res = await clientFetch(`/portfolio-comments/create/${portfolioId}`, {
        method: "POST",
        body: JSON.stringify({ comment }),
    });
    return res.json();
};

export const deleteComment = async (commentId: string) => {
    const res = await clientFetch(`/portfolio-comments/delete/${commentId}`, { method: "DELETE" });
    return res.json();
};

export const updateComment = async (commentId: string, comment: string) => {
    const res = await clientFetch(`/portfolio-comments/update/${commentId}`, {
        method: "PATCH",
        body: JSON.stringify({ comment }),
    });
    return res.json();
};
