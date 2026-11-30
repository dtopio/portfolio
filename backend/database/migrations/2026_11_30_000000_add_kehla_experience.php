<?php

use App\Models\Experience;
use App\Models\Profile;
use App\Models\Skill;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        if (! Experience::where('organization', 'Kehla')->exists()) {
            Experience::query()->increment('sort_order');
            Experience::create([
                'title' => 'Lead Developer',
                'organization' => 'Kehla',
                'location' => 'Phnom Penh, Cambodia',
                'type' => 'work',
                'start_date' => '2026-08-01',
                'end_date' => null,
                'description' => 'Lead development of Kehla, a sports and fitness booking platform for Cambodia, across a production web app (Next.js, React, TypeScript, Tailwind CSS) and a React Native / Expo mobile app on iOS and Android, both served by one shared API. Built the coach dashboard on web and mobile (daily overview, client tracking, schedule, pricing, earnings and messaging) and booking and checkout flows for courts, classes and coaching paid by KHQR through ABA PayWay. Ship mobile releases through TestFlight and over-the-air updates.',
                'sort_order' => 0,
            ]);
        }

        $newSkills = [
            ['name' => 'Next.js', 'category' => 'Frontend', 'level' => 'Advanced', 'icon' => 'nextdotjs'],
            ['name' => 'React Native / Expo', 'category' => 'Mobile', 'level' => 'Intermediate', 'icon' => 'expo'],
            ['name' => 'Prisma', 'category' => 'Database', 'level' => 'Intermediate', 'icon' => 'prisma'],
            ['name' => 'KHQR / ABA PayWay', 'category' => 'APIs & Auth', 'level' => 'Intermediate', 'icon' => null],
            ['name' => 'Vercel', 'category' => 'Tools & Testing', 'level' => 'Intermediate', 'icon' => 'vercel'],
        ];
        $order = (int) Skill::max('sort_order');
        foreach ($newSkills as $skill) {
            if (! Skill::where('name', $skill['name'])->exists()) {
                Skill::create($skill + ['sort_order' => ++$order]);
            }
        }

        Profile::current()->update([
            'tagline' => 'Lead Developer at Kehla · Full-Stack Web & Mobile',
            'summary' => 'I build production web and mobile apps with **React**, **Next.js**, **React Native** and **TypeScript**, plus **Vue** and **Laravel**, from UI design to APIs, databases and KHQR payments. Available for freelance projects.',
            'stack' => ['React', 'Next.js', 'React Native', 'TypeScript', 'Vue 3', 'Laravel', 'Tailwind CSS', 'PostgreSQL'],
        ]);
    }

    public function down(): void
    {
        Experience::where('organization', 'Kehla')->delete();
        Skill::whereIn('name', ['Next.js', 'React Native / Expo', 'Prisma', 'KHQR / ABA PayWay', 'Vercel'])->delete();
    }
};
