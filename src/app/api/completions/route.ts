import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { playerId, tilePosition, promptText, answerText } = await request.json();

    // Validate required fields
    if (!playerId || tilePosition === undefined || !promptText || !answerText) {
      return NextResponse.json(
        { error: 'Missing required fields: playerId, tilePosition, promptText, answerText' },
        { status: 400 }
      );
    }

    // Validate that player exists
    const player = await prisma.player.findUnique({
      where: { id: playerId }
    });

    if (!player) {
      return NextResponse.json(
        { error: 'Player not found' },
        { status: 404 }
      );
    }

    // Check if this tile is already completed
    const existingCompletion = await prisma.completion.findFirst({
      where: {
        playerId: playerId,
        tilePosition: tilePosition
      }
    });

    if (existingCompletion) {
      return NextResponse.json(
        { error: 'This tile has already been completed' },
        { status: 409 }
      );
    }

    // Create the completion
    const completion = await prisma.completion.create({
      data: {
        playerId,
        tilePosition,
        promptText: promptText.trim(),
        answerText: answerText.trim()
      }
    });

    // Update player's last active timestamp
    await prisma.player.update({
      where: { id: playerId },
      data: { lastActive: new Date() }
    });

    return NextResponse.json({
      id: completion.id,
      tilePosition: completion.tilePosition,
      promptText: completion.promptText,
      answerText: completion.answerText,
      completedAt: completion.completedAt
    });

  } catch (error) {
    console.error('Error creating completion:', error);
    return NextResponse.json(
      { error: 'Failed to save completion' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const playerId = searchParams.get('playerId');

    if (!playerId) {
      return NextResponse.json(
        { error: 'playerId parameter is required' },
        { status: 400 }
      );
    }

    // Validate that player exists
    const player = await prisma.player.findUnique({
      where: { id: parseInt(playerId) }
    });

    if (!player) {
      return NextResponse.json(
        { error: 'Player not found' },
        { status: 404 }
      );
    }

    // Get all completions for the player
    const completions = await prisma.completion.findMany({
      where: { playerId: parseInt(playerId) },
      orderBy: { completedAt: 'desc' }
    });

    return NextResponse.json({
      playerId: parseInt(playerId),
      completions: completions.map(completion => ({
        id: completion.id,
        tilePosition: completion.tilePosition,
        promptText: completion.promptText,
        answerText: completion.answerText,
        completedAt: completion.completedAt
      }))
    });

  } catch (error) {
    console.error('Error fetching completions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch completions' },
      { status: 500 }
    );
  }
}

// DELETE endpoint to remove a completion (optional feature)
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const completionId = searchParams.get('id');
    const playerId = searchParams.get('playerId');

    if (!completionId || !playerId) {
      return NextResponse.json(
        { error: 'Both id and playerId parameters are required' },
        { status: 400 }
      );
    }

    // Verify the completion belongs to the player
    const completion = await prisma.completion.findFirst({
      where: {
        id: parseInt(completionId),
        playerId: parseInt(playerId)
      }
    });

    if (!completion) {
      return NextResponse.json(
        { error: 'Completion not found or does not belong to this player' },
        { status: 404 }
      );
    }

    // Delete the completion
    await prisma.completion.delete({
      where: { id: parseInt(completionId) }
    });

    return NextResponse.json({
      success: true,
      message: 'Completion deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting completion:', error);
    return NextResponse.json(
      { error: 'Failed to delete completion' },
      { status: 500 }
    );
  }
}