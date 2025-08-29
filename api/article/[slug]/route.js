// frontend/api/article/[slug]/route.js
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  const { slug } = params;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/get_feed`);
    const articles = await res.json();

    const article = articles.find(
      a => a.id === slug || a.slug === slug || a.id === parseInt(slug, 10)
    );

    if (!article) {
      return NextResponse.json({ message: 'Article not found' }, { status: 404 });
    }

    return NextResponse.json(article);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

