import { useState } from 'react';
import {
  QUIZ_QUESTION_COUNT,
  quizPool,
  type MediaOptionKey,
} from '@/data/media';
import { useGameResult } from '@/hooks/useGameResult';
import { useGameSound } from '@/hooks/useGameSound';
import { shuffle, starsForCorrect } from '@/lib/games';
import { GameShell } from '@/components/media/GameShell';
import { PlayQuestionCard } from '@/components/media/PlayQuestionCard';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

function buildRound() {
  return shuffle(quizPool).slice(0, QUIZ_QUESTION_COUNT);
}

export default function QuizGamePage() {
  const [questions, setQuestions] = useState(buildRound);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<MediaOptionKey | undefined>(undefined);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(0);
  const { result, saving, finish, reset } = useGameResult('quiz');
  const { play } = useGameSound();

  const question = questions[index];
  const isLast = index === questions.length - 1;

  function check() {
    setChecked(true);
    if (selected === question.answer) {
      setCorrect((value) => value + 1);
      play('correct');
    } else {
      play('wrong');
    }
  }

  function next() {
    if (isLast) {
      void finish({
        stars: starsForCorrect(correct, questions.length),
        score: Math.round((correct / questions.length) * 100),
        correct,
        total: questions.length,
      });
      play('win');
      return;
    }
    setIndex((value) => value + 1);
    setSelected(undefined);
    setChecked(false);
  }

  function replay() {
    setQuestions(buildRound());
    setIndex(0);
    setSelected(undefined);
    setChecked(false);
    setCorrect(0);
    reset();
  }

  return (
    <GameShell
      title="Kuis Tantangan"
      description="Delapan soal campuran tentang interaksi sosial. Jawab dengan teliti!"
      result={result}
      saving={saving}
      onReplay={replay}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="indigo">
          Soal {index + 1} dari {questions.length}
        </Badge>
        <Badge variant="terracotta">{correct} benar</Badge>
      </div>
      <Progress
        value={((index + (checked ? 1 : 0)) / questions.length) * 100}
        className="mb-3"
        aria-label="Progres kuis"
      />
      <PlayQuestionCard
        question={question}
        selected={selected}
        onSelect={setSelected}
        checked={checked}
        onCheck={check}
        onNext={next}
        nextLabel={isLast ? 'Selesai' : 'Soal berikutnya'}
      />
    </GameShell>
  );
}
