/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Modal, Input, Button, Spin, Pagination } from "antd";
import { IMeta } from "@/components/ui/ReusePagination";
import { AiOutlineHeart, AiFillHeart, AiOutlineComment } from "react-icons/ai";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { IoCloseOutline, IoTrashOutline } from "react-icons/io5";
import { MdOutlineEdit } from "react-icons/md";
import Cookies from "js-cookie";
import { decodedToken } from "@/utils/jwt";
import { getServerUrl } from "@/helpers/config/envConfig";
import ShareButton from "@/components/shared/ShareButton";
import { AllImages } from "../../../../public/assets/AllImages";
import {
    toggleLike,
    getComments,
    postComment,
    deleteComment,
    updateComment,
} from "@/service/PortfolioService/PortfolioApi";

interface IPortfolioComment {
    _id: string;
    comment: string;
    userId: {
        _id: string;
        fullName: string;
        profileImage: string;
    };
    portfolioId: string;
    createdAt: string;
    updatedAt: string;
}

interface LooksDetailsModalProps {
    open: boolean;
    onClose: () => void;
    record: any;
    onLikeChange?: (portfolioId: string, isLiked: boolean, likesCount: number) => void;
}

const LooksDetailsModal = ({ open, onClose, record, onLikeChange }: LooksDetailsModalProps) => {
    console.log(record)
    const [comments, setComments] = useState<IPortfolioComment[]>([]);
    const [likesCount, setLikesCount] = useState(0);
    const [isLiked, setIsLiked] = useState(false);
    const [loadingComments, setLoadingComments] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [liking, setLiking] = useState(false);
    const [commentText, setCommentText] = useState("");
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editText, setEditText] = useState("");
    const [previewOpen, setPreviewOpen] = useState(false);
    const [commentPage, setCommentPage] = useState(1);
    const [commentMeta, setCommentMeta] = useState<IMeta | null>(null);

    const token = Cookies.get("bsw_access_token");
    const currentUser = token ? (decodedToken(token) as any) : null;
    const currentUserId: string | undefined = currentUser?._id ?? currentUser?.id;
    const isLoggedIn = !!currentUser;

    const fetchComments = useCallback(async (page: number) => {
        if (!record?.portfolioId) return;
        setLoadingComments(true);
        try {
            const res = await getComments(record.portfolioId, page);
            setComments(res?.data?.comments ?? []);
            setCommentMeta(res?.data?.meta ?? null);
        } finally {
            setLoadingComments(false);
        }
    }, [record?.portfolioId]);

    useEffect(() => {
        if (!open || !record) return;
        setLikesCount(record.likesCount ?? 0);
        setIsLiked(record.isLiked ?? false);
        setCommentPage(1);
        fetchComments(1);
    }, [open, fetchComments, record]);

    useEffect(() => {
        if (!open) {
            setComments([]);
            setCommentText("");
            setEditingId(null);
            setEditText("");
            setPreviewOpen(false);
            setCommentPage(1);
            setCommentMeta(null);
        }
    }, [open]);

    const handleLike = async () => {
        if (!isLoggedIn || liking) return;
        setLiking(true);
        const wasLiked = isLiked;
        const newIsLiked = !wasLiked;
        const newCount = wasLiked ? likesCount - 1 : likesCount + 1;
        setIsLiked(newIsLiked);
        setLikesCount(newCount);
        try {
            await toggleLike(record.portfolioId);
            onLikeChange?.(record.portfolioId, newIsLiked, newCount);
        } catch {
            setIsLiked(wasLiked);
            setLikesCount(likesCount);
        } finally {
            setLiking(false);
        }
    };

    const handleCommentPageChange = (page: number) => {
        setCommentPage(page);
        fetchComments(page);
    };

    const handleSubmitComment = async () => {
        if (!commentText.trim() || !isLoggedIn || submitting) return;
        setSubmitting(true);
        try {
            await postComment(record.portfolioId, commentText.trim());
            setCommentText("");
            setCommentPage(1);
            await fetchComments(1);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (commentId: string) => {
        try {
            await deleteComment(commentId);
            setComments((prev) => prev.filter((c) => c._id !== commentId));
        } catch {
            // silent — comment stays in list if delete fails
        }
    };

    const handleUpdate = async (commentId: string) => {
        if (!editText.trim()) return;
        try {
            await updateComment(commentId, editText.trim());
            setComments((prev) =>
                prev.map((c) => c._id === commentId ? { ...c, comment: editText.trim() } : c)
            );
            setEditingId(null);
            setEditText("");
        } catch {
            // silent
        }
    };

    if (!record) return null;

    return (
        <>
            <Modal
                open={open}
                onCancel={onClose}
                footer={null}
                centered
                className="w-[90%]! lg:w-250!"
            >
                <div className="mt-6 p-1 overflow-y-auto max-h-[90vh]">
                    {/* Portfolio Image — click to fullscreen preview */}
                    <div className="cursor-zoom-in flex justify-center bg-black/5 rounded-lg" onClick={() => setPreviewOpen(true)}>
                        <Image
                            src={record.image}
                            alt={record.name}
                            width={1000}
                            height={1000}
                            fetchPriority="high"
                            priority={true}
                            className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                        />
                    </div>

                    <div className="px-2 py-4 flex flex-col gap-4">
                        {/* Like / Comment counts */}
                        <div className="flex items-center gap-5 text-gray-600 text-sm lg:text-base">
                            <button
                                onClick={handleLike}
                                disabled={!isLoggedIn || liking}
                                title={!isLoggedIn ? "Log in to like" : undefined}
                                className={`flex items-center gap-1.5 transition-colors cursor-pointer ${isLiked ? "text-red-500" : "hover:text-red-400"
                                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                            >
                                {isLiked
                                    ? <AiFillHeart size={20} className="text-red-500" />
                                    : <AiOutlineHeart size={20} />
                                }
                                <span>{likesCount}</span>
                            </button>
                            <span className="flex items-center gap-1.5">
                                <AiOutlineComment size={20} />
                                <span>{comments.length}</span>
                            </span>
                            {record.shareUrl && <ShareButton url={record.shareUrl} />}
                        </div>

                        {/* Stylist profile link */}
                        <Link href={`/beauty-pros/${encodeURIComponent(record.id)}`} className="flex items-center gap-3">
                            <Image
                                src={record.profile}
                                alt={record.name}
                                width={1000}
                                height={1000}
                                fetchPriority="high"
                                priority={true}
                                className="object-cover w-12 h-12 rounded-full shrink-0"
                            />
                            <div>
                                <p className="text-sm sm:text-base lg:text-lg font-semibold">{record.name}</p>
                                {record.location && (
                                    <p className="text-xs lg:text-sm text-base-color/70 flex items-center gap-1">
                                        <HiOutlineLocationMarker className="shrink-0 size-4" />
                                        {record.location}
                                    </p>
                                )}
                            </div>
                        </Link>

                        {/* Comments */}
                        <div>
                            <p className="font-semibold text-sm text-gray-900 mb-3">
                                Comments ({commentMeta?.total ?? comments.length})
                            </p>

                            {loadingComments ? (
                                <div className="flex justify-center py-6">
                                    <Spin />
                                </div>
                            ) : comments.length === 0 ? (
                                <p className="text-center text-gray-400 text-sm py-4">
                                    No comments yet. Be the first!
                                </p>
                            ) : (
                                <div className="flex flex-col gap-3">
                                    {comments.map((c) => {
                                        const isOwner = !!(currentUserId && c.userId?._id === currentUserId);
                                        const avatarSrc = c.userId?.profileImage
                                            ? `${getServerUrl()}${c.userId.profileImage}`
                                            : AllImages.dummyProfile;
                                        const date = new Date(c.createdAt).toLocaleDateString("en-GB", {
                                            day: "numeric", month: "short", year: "numeric",
                                        });

                                        return (
                                            <div key={c._id} className="flex gap-3 bg-black/5 rounded-lg p-3">
                                                <Image
                                                    src={avatarSrc}
                                                    alt={c.userId?.fullName ?? "user"}
                                                    width={100}
                                                    height={100}
                                                    className="object-cover w-8 h-8 rounded-full shrink-0 mt-0.5"
                                                    priority
                                                    fetchPriority="high"
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <p className="text-xs text-gray-400">
                                                            <span className="font-semibold text-gray-800">
                                                                {c.userId?.fullName ?? "User"}
                                                            </span>
                                                            {" · "}{date}
                                                        </p>
                                                        {isOwner && editingId !== c._id && (
                                                            <div className="flex items-center gap-1 shrink-0">
                                                                <button
                                                                    onClick={() => { setEditingId(c._id); setEditText(c.comment); }}
                                                                    className="text-gray-400 hover:text-secondary-color transition-colors p-0.5 cursor-pointer"
                                                                >
                                                                    <MdOutlineEdit size={14} />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleDelete(c._id)}
                                                                    className="text-gray-400 hover:text-red-500 transition-colors p-0.5 cursor-pointer"
                                                                >
                                                                    <IoTrashOutline size={14} />
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {editingId === c._id ? (
                                                        <div className="mt-1.5 flex items-center gap-2">
                                                            <Input
                                                                value={editText}
                                                                onChange={(e) => setEditText(e.target.value)}
                                                                size="small"
                                                                className="flex-1 text-xs"
                                                                onPressEnter={() => handleUpdate(c._id)}
                                                                autoFocus
                                                            />
                                                            <Button
                                                                size="small"
                                                                type="primary"
                                                                className="bg-secondary-color! border-secondary-color! text-xs"
                                                                onClick={() => handleUpdate(c._id)}
                                                            >
                                                                Save
                                                            </Button>
                                                            <Button
                                                                size="small"
                                                                className="text-xs"
                                                                onClick={() => { setEditingId(null); setEditText(""); }}
                                                            >
                                                                Cancel
                                                            </Button>
                                                        </div>
                                                    ) : (
                                                        <p className="text-xs text-gray-600 mt-1 leading-relaxed wrap-break-word">
                                                            {c.comment}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {commentMeta && commentMeta.totalPage > 1 && (
                            <div className="flex justify-center mt-2">
                                <Pagination
                                    current={commentPage}
                                    total={commentMeta.total}
                                    pageSize={commentMeta.limit}
                                    onChange={handleCommentPageChange}
                                    showSizeChanger={false}
                                    size="small"
                                />
                            </div>
                        )}

                        {/* Comment input or login prompt */}
                        {isLoggedIn ? (
                            <div className="flex items-end gap-2 border-t pt-3">
                                <Input.TextArea
                                    value={commentText}
                                    onChange={(e) => setCommentText(e.target.value)}
                                    placeholder="Write a comment..."
                                    className="flex-1 rounded-lg text-sm"
                                    variant="borderless"
                                    autoSize={{ minRows: 1, maxRows: 3 }}
                                    onPressEnter={(e) => { e.preventDefault(); handleSubmitComment(); }}
                                />
                                <Button
                                    type="primary"
                                    size="small"
                                    loading={submitting}
                                    disabled={!commentText.trim()}
                                    className="bg-secondary-color! border-secondary-color! rounded-lg px-4"
                                    onClick={handleSubmitComment}
                                >
                                    Post
                                </Button>
                            </div>
                        ) : (
                            <p className="text-center text-xs text-gray-400 border-t pt-3">
                                <Link href="/sign-in" className="text-secondary-color font-medium">Log in</Link>
                                {" "}to like and comment
                            </p>
                        )}
                    </div>
                </div>
            </Modal>

            {/* Fullscreen image preview */}
            {previewOpen && (
                <div
                    className="fixed inset-0 z-1001 bg-black/90 flex items-center justify-center p-4"
                    onClick={() => setPreviewOpen(false)}
                >
                    <button
                        onClick={(e) => { e.stopPropagation(); setPreviewOpen(false); }}
                        className="absolute top-4 right-4 bg-primary-color rounded-2xl p-1 text-2xl text-secondary-color cursor-pointer"
                    >
                        <IoCloseOutline />
                    </button>
                    <div className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
                        <Image
                            src={record.image}
                            alt={record.name}
                            width={1200}
                            height={1200}
                            fetchPriority="high"
                            priority={true}
                            className="w-full h-auto max-h-[90vh] object-contain rounded-xl"
                        />
                    </div>
                </div>
            )}
        </>
    );
};

export default LooksDetailsModal;
