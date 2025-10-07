-- CreateTable
CREATE TABLE "Game" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "playerX" INTEGER NOT NULL,
    "playerO" INTEGER,
    "board" TEXT NOT NULL DEFAULT '---------',
    "turn" INTEGER NOT NULL,
    "winner" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "Game_playerX_idx" ON "Game"("playerX");

-- CreateIndex
CREATE INDEX "Game_playerO_idx" ON "Game"("playerO");
