import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { generateBingoCard } from '@/lib/cardGenerator';
import { PromptsFile } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json();
    
    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      );
    }

    // Check if player already exists
    let player = await prisma.player.findUnique({
      where: { email: email.toLowerCase().trim() }
    });

    if (player) {
      // Return existing player with their card
      return NextResponse.json({
        id: player.id,
        email: player.email,
        name: player.name,
        cardLayout: player.cardLayout
      });
    }

    // Get active game session to generate new card
    const activeSession = await prisma.gameSession.findFirst({
      where: { active: true },
      orderBy: { createdAt: 'desc' }
    });

    if (!activeSession) {
      return NextResponse.json(
        { error: 'No active game session. Please contact admin to start a game.' },
        { status: 404 }
      );
    }

    // Generate new bingo card
    const prompts = activeSession.promptsData as PromptsFile;
    const cardLayout = generateBingoCard(prompts);

    // Create new player
    player = await prisma.player.create({
      data: {
        email: email.toLowerCase().trim(),
        name: name?.trim() || null,
        cardLayout: cardLayout as any, // Prisma Json type
      }
    });

    return NextResponse.json({
      id: player.id,
      email: player.email,
      name: player.name,
      cardLayout: player.cardLayout
    });

  } catch (error) {
    console.error('Error creating/retrieving player:', error);
    return NextResponse.json(
      { error: 'Failed to create player session' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json(
        { error: 'Email parameter is required' },
        { status: 400 }
      );
    }

    const player = await prisma.player.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: {
        completions: {
          orderBy: { completedAt: 'desc' }
        }
      }
    });

    if (!player) {
      return NextResponse.json(
        { error: 'Player not found' },
        { status: 404 }
      );
    }

    // Update last active timestamp
    await prisma.player.update({
      where: { id: player.id },
      data: { lastActive: new Date() }
    });

    return NextResponse.json({
      id: player.id,
      email: player.email,
      name: player.name,
      cardLayout: player.cardLayout,
      completions: player.completions
    });

  } catch (error) {
    console.error('Error fetching player:', error);
    return NextResponse.json(
      { error: 'Failed to fetch player data' },
      { status: 500 }
    );
  }
}