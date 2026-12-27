# Momentum

## Related Links

Website: [momentum-ede96.web.app](https://momentum-ede96.web.app) (sign in with a Google account, free; UI in Chinese)  
Current version: v1.2.0

## Project Overview

A personal timetable web app that tells me what to do right now. The top of the screen shows the current time block, how much time is left in it, and what comes next. Finished tasks count toward each day's habits automatically, there's room for to-dos and daily progress notes alongside, and on weekends I answer a few review questions.

The timetable follows my own routine (classes, deep work, English, reading, exercise, bedtime), but the timetable, types, habits, and review questions can all be edited on the Settings page, so anyone can swap in their own routine. The site can be added to a phone's home screen as an app, works offline, and shares one set of records between phone and computer.

### Origin and Motivation

After being worn down by graduate admission interviews, I realized there was still a real gap between where I was and where I wanted to be. It also sent me back to an idea from _Atomic Habits_: rather than relying on willpower alone, building a system and environment that suit you may be what keeps you acting over the long run.

Since I tend to work best in long, uninterrupted stretches, I designed Project Momentum as a personal time management system built around deep work. Planning each day's tasks in advance sets a steady rhythm, while tasks and breaks stay adjustable, so the plan can bend to how the day actually goes instead of locking me into a rigid timetable.

The goal isn't just to use time more efficiently. Through a systematic routine, I want to gradually build the ability to keep going, rest when I need to, and get back into work afterward.

### Design Principles

Project Momentum isn't just a to-do list. It's a personal time management system built on time blocks that combines task management, rest planning, and a weekly review. The design rests on these principles:

1. **Deep Work**: Tasks are scheduled in longer blocks to cut down on the distraction of frequent switching, so I can focus on one activity instead of jumping between tasks.
2. **Flexibility**: The daily timetable is planned ahead, but it isn't a fixed constraint. When an ad-hoc task or something unexpected comes up, I can change the time and order of the day's tasks, keeping the overall plan while leaving room to adapt.
3. **Active Execution**: I start and end each task myself, rather than having the app assume it happened on schedule. Recording what actually happened keeps planned time and actual time separate.
4. **Recovery**: Rest is treated as part of time management, not as empty space between work. Beyond leisure, it accounts for short naps and recovering energy, so long work sessions or low-quality breaks don't drag down what comes next.
5. **Continuous Improvement**: A weekly review looks at what got done, how time was spent, and what got in the way, then adjusts the plan going forward, rather than chasing the completion rate of a single plan.

## Screens

| Screen    | Contents                                                                                                                                              |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Today     | Current block, progress ruler, and the full-day timetable; tasks can be started, paused, and ended with actual times recorded; to-dos and daily notes; drag to adjust the timetable; recovery mode |
| This Week | How many days each habit was done this week, whether the weekly goal was met, total time, and each day's plan                                        |
| Review    | Weekly review questions, JSON backup export and import, and the signed-in account                                                                    |
| Rules     | Kinds of blocks, what to drop first when time runs short, and how starting, ending, and completion are judged                                        |
| Settings  | Weekly template, special-day templates, types and colors, habits and weekly goals, review questions, and what time the day starts                     |

Every page has a Tour button in the top-right corner that walks through how to use it, and on first sign-in a welcome card offers to either adjust the routine first or start with the sample one.

### Today: What to Do Now

<figure>
  <img src="/images/projects/project-momentum/today.png" width="1100" height="2045" alt="The Today page: at the top, an in-progress card for reading showing a 14:00 start, 30 minutes elapsed, a progress ruler, 30 minutes left of 1 hour, light activity next at 15:30, plus End, Pause, switch back to English, and floating item buttons; bottom left, the day's timetable; bottom right, today's goals, to-dos, today's output and progress, and recovery mode" style="display: block; margin: 0 auto; width: 80%; height: auto;" />
  <figcaption style="text-align: center;">The Today page: the current block and its controls on top, the timetable by actual times on the left, and today's goals, to-dos, and daily notes on the right (UI in Chinese)</figcaption>
</figure>

- **Now**: Start and end a task to record actual times; pause halfway, switch back to the previous task, and resume later. Moving on to the next piece of content (say, from unit one to unit two) adds a Roman numeral (Reading II) and counts as another session.
- **Floating items**: Things without a fixed time, like meals and showers, are started when I get to them, pausing whatever task is running.
- **Pins**: Each block has a pin for its start and its end; a pinned end starts or ends on the clock, so a meeting with a known start but an open end pins only the start.
- **Backfill and undo**: A forgotten start can be recorded with the actual time, and a mis-tap can be undone.
- **To-dos**: Jot down each category's items for the day; checked ones are listed above the daily notes, and unfinished ones can be moved to the next day.
- **Recovery mode**: On a bad day, pick which blocks to cancel; canceled blocks are marked canceled, not missed.

### Adjusting the Timetable

On the timeline, drag a task to move it or drag its right edge to change its length, in 5-minute steps; the keyboard works too. Fixed blocks such as classes and commutes have dashed borders and can't be moved. Tasks can be dragged over each other, and overlaps are listed as conflicts that must all be resolved before confirming. Wrongly recorded times can be fixed here too, including on past days, and another day's timetable or a saved special-day template (such as an exam day) can be applied directly.

<figure>
  <img src="/images/projects/project-momentum/insert-task.png" width="1068" height="274" alt="Insert form: slot set to new task, name 'group discussion', start 15:30, length 60 minutes, type ad-hoc event, the fixed-time checkbox unchecked, and an Insert button" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Inserting an ad-hoc task: existing tasks aren't pushed back; overlaps are listed as conflicts to drag apart by hand (UI in Chinese)</figcaption>
</figure>

<figure>
  <img src="/images/projects/project-momentum/timeline-conflict.png" width="1068" height="358" alt="On the timeline, light activity overlaps the newly inserted group discussion, which is pushed to a second row, both outlined in red; the conflicts box shows 1 conflict, light activity and group discussion overlapping 15:30–16:00 (30 min)" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">When tasks overlap: the timeline splits into two rows, and the conflicts box lists each overlap with its time and length; selecting an item focuses that task so it can be moved off with the arrow keys</figcaption>
</figure>

### This Week: Habit Progress and Daily Plans

<figure>
  <img src="/images/projects/project-momentum/week-habits.png" width="1068" height="520" alt="Habit progress on the This Week page: one row each for fixed wake and bed time, English, reading, exercise, deep work, and the weekly review, each with Monday-to-Sunday boxes, session count and total time, and days met, such as 7/7 days for fixed wake and bed time, 6 sessions totaling 4 h 10 min and 6/5 days for English, and 3/4 days for reading" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Which days each habit was done this week, how many times and for how long; the goal is a weekly number of days, not every day</figcaption>
</figure>

<figure>
  <img src="/images/projects/project-momentum/week-schedule.png" width="1068" height="977" alt="Daily plans on the This Week page: one card per day from Monday to Sunday, listing the day's theme (such as coursework and side project day), wake-up time (with a target of 08:30 on floating wake-up days), and the blocks for classes, deep work, exercise, English, and reading, with a link to the full timetable" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">The week at a glance: each day has its own theme, wake-up time, and blocks for each kind of task</figcaption>
</figure>

### Review: Weekly Questions

<figure>
  <img src="/images/projects/project-momentum/weekly-review.png" width="1068" height="1265" alt="Weekly review page: six questions, each with a text box, such as what got done this week, the most important thing next week, and which habits worked or didn't, a note that questions can be edited on the Settings page, and export and import JSON backup buttons at the bottom" style="display: block; margin: 0 auto; width: 90%; height: auto;" />
  <figcaption style="text-align: center;">Weekly review questions, saved automatically and editable on the Settings page, with JSON backup export and import</figcaption>
</figure>

### Rules: What Counts as Done

Rules that work for any timetable: the kinds of blocks, what to protect and what to drop first when time runs short, how to start and end, what counts as done, and how sessions and hours are counted.

<figure>
  <img src="/images/projects/project-momentum/rules.png" width="1068" height="863" alt="Rules page: the order to cut back when time runs short (sleep, fixed commitments, meals and other daily needs, the day's most important task, other habits, light tasks, open time), and the kinds of blocks: fixed, pinned start, pinned end, task, and floating item, each with how it counts as done" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">When time runs short, cut back from the bottom up; and how each of the five kinds of block starts and counts as done</figcaption>
</figure>

### Settings: Swapping In Your Own Routine

<figure>
  <img src="/images/projects/project-momentum/settings-template.png" width="1068" height="1050" alt="Weekly template on the Settings page: Monday-to-Sunday buttons, Sunday's timeline, a 23:30 bedtime, and one row each for deep work, English, and reading, each with name, type, kind, start and end pins, start time, and length" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">The weekly template: drag on the timeline, or change each block's type, pins, start time, and length in the list</figcaption>
</figure>

- **Weekly template**: Edit each day's blocks on a timeline and a list, set each day's theme and bedtime, and copy a day to others.
- **Special-day templates**: Save a day like an exam day, then apply it to a date or load it as a weekday's template.
- **Types and habits**: Add, rename, and delete types, and set each one's highlight color, linked habit, and whether it can be inserted as a task; custom colors are adjusted automatically to meet contrast requirements. Habits have editable weekly goals and order.
- **Review questions**: Add, reword, delete, and reorder.
- **Day start**: Night owls can start the day in the small hours, so bedtime can fall past midnight.

## Design Trade-offs and Lessons from Use

Project Momentum grew out of my own needs, so some design choices aren't about convenience. They take into account how I actually behave and what effect each mechanism might have.

1. **Unfinished tasks don't carry over automatically**
   - **How it works**: Tasks not finished today aren't moved to the next day. To do them another day, I have to schedule them again.
   - **Why**: This keeps unfinished tasks from piling up and crowding later timetables, and it makes me rethink their priority.
2. **The day's timetable stays adjustable**
   - **How it works**: Tasks can be moved within the same day; a new task is added through the insert feature, which adjusts the existing timetable.
   - **Why**: Compared with a fully fixed timetable, this keeps the original plan while letting me respond to how the day actually goes, instead of abandoning the whole plan over one ad-hoc task.
3. **Actual time is recorded by starting and ending tasks**
   - **How it works**: I start and end each task by hand. If the previous task hasn't ended, the elapsed time still counts toward it; the time between ending one task and starting the next counts as rest.
   - **Why**: Planned time isn't treated as time actually spent, so I can see the gap between the plan and what I really did.
4. **Leisure and recovery breaks are separate**
   - **How it works**: Besides regular rest blocks, I can insert extra recovery breaks, such as a short nap or resting my eyes.
   - **Why**: In practice, rest doesn't always restore energy. Scrolling on my phone is entertaining, but it doesn't necessarily make me less tired. So breaks should fit what I actually need, not just get longer.
5. **No punishment as the main tool**
   - **How it works**: Postponed, canceled, and unfinished tasks are all kept on record and examined in the weekly review, rather than pushing me to finish tasks with point deductions or penalties.
   - **Why**: Piling up failure records or penalties can make me numb to the records over time. Instead, the review is for finding problems that keep coming up and adjusting the system and how I work.

## Technical Architecture

- **Frontend**: Vite + TypeScript, views rendered with lit-html and split into components, styled with Sass.
- **PWA**: `vite-plugin-pwa` makes the site installable, so it can be added to a phone's home screen and opened and used offline.
- **Data**: Reads and writes go through a storage backend interface. The website signs in with a Google account and keeps records in Firestore, one settings document and one records document per month for each account; saves write only the days that changed, changes from another device sync in right away, and changes that can't be saved (offline, quota used up) stay on the device and are saved later. Run with `npm run dev`, it needs no sign-in and writes to the project's `data/` folder instead.
- **Deployment**: Pushing a version tag has GitHub Actions build and deploy the site to Firebase Hosting and create a matching Release, with the version shown in the footer; ordinary pushes to main don't touch the live site.
- **Accessibility**: Aims for WCAG 2.2 AA; the build runs a type check plus contrast and font-size checks in both light and dark mode first.

## Current Progress

v1.2.0 is released, and the site is live for anyone to sign in with a Google account. All five screens (Today, This Week, Review, Rules, and Settings) are in use, and it installs as an app with records synced between phone and computer in real time.

## Future Work

- **Timetable density**: Have the system assess, from the timetable and the actual log, whether each day is packed too tight or too loose, such as whether breaks between tasks are long enough and which blocks are often pushed back or left unfinished.
- **Long-term comparison charts**: Show this week's hours and completion alongside longer periods, such as past weeks and months, to reveal how the routine changes over time.
- **Custom rewards**: Let users define their own rewards and tie them to habits or goals, to be claimed once those are reached.
