import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { PromptsFile } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const promptsData: PromptsFile = body;

    // Validate the prompts structure
    const requiredCategories = ['personal', 'random', 'company'];
    for (const category of requiredCategories) {
      if (!promptsData[category as keyof PromptsFile] || 
          !Array.isArray(promptsData[category as keyof PromptsFile]) ||
          promptsData[category as keyof PromptsFile].length < 15) {
        return NextResponse.json(
          { error: `Invalid or insufficient prompts in ${category} category` },
          { status: 400 }
        );
      }
    }

    // Deactivate any existing active game sessions
    await prisma.gameSession.updateMany({
      where: { active: true },
      data: { active: false }
    });

    // Create new game session
    const gameSession = await prisma.gameSession.create({
      data: {
        promptsData: promptsData as any, // Prisma Json type
        active: true
      }
    });

    return NextResponse.json({
      success: true,
      sessionId: gameSession.id,
      message: 'Prompts uploaded successfully'
    });

  } catch (error) {
    console.error('Error uploading prompts:', error);
    return NextResponse.json(
      { error: 'Failed to upload prompts' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // Get the active game session
    const activeSession = await prisma.gameSession.findFirst({
      where: { active: true },
      orderBy: { createdAt: 'desc' }
    });

    if (!activeSession) {
      return NextResponse.json(
        { error: 'No active game session found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      sessionId: activeSession.id,
      prompts: activeSession.promptsData,
      createdAt: activeSession.createdAt
    });

  } catch (error) {
    console.error('Error fetching prompts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch prompts' },
      { status: 500 }
    );
  }
}