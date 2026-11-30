<?php

use App\Models\Profile;
use App\Models\Project;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        if (! Project::where('slug', 'kehla')->exists()) {
            Project::query()->increment('sort_order');
            Project::create([
                'title' => 'Kehla: Sports & Fitness Booking Platform',
                'slug' => 'kehla',
                'description' => 'Cambodia\'s sports and fitness booking platform, live on the web, iOS and Android. People book courts, classes, coaches and events and pay by KHQR; venues, clubs and coaches run their business from their own dashboards. As Lead Developer I build across the Next.js web app and the React Native / Expo mobile app on one shared API: the coach dashboard (schedule, clients, pricing, earnings, messaging), booking and checkout flows paid through ABA PayWay, and mobile releases through TestFlight and over-the-air updates. Presented at FrancoTech 2026 in Phnom Penh.',
                'tech_stack' => ['Next.js', 'React', 'React Native', 'Expo', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'ABA PayWay / KHQR'],
                'tags' => ['Full-stack', 'Mobile', 'Production'],
                'github_url' => null,
                'demo_url' => 'https://playkehla.com',
                'featured' => true,
                'sort_order' => 0,
            ]);
        }

        Profile::current()->update([
            'bio' => "I'm a full-stack developer based in Phnom Penh, and Lead Developer at Kehla, Cambodia's sports and fitness booking platform. I work across the whole product: the Next.js web app, the React Native mobile app on iOS and Android, the APIs and database behind them, and payments by KHQR.\n\nBefore Kehla I spent two years as a Software Developer at the American University of Phnom Penh, building internal platforms with Vue 3 and Laravel: a request and approval system used by 200+ staff, and a student information system covering admissions, records and fees. I hold a dual degree in Computer Science (Fort Hays State University, Kansas) and Information Technology Management (AUPP).\n\nI like owning a feature from the first sketch to the release, and I care about interfaces that feel fast and obvious. I'm open to freelance work: websites, dashboards, booking systems and mobile apps. Outside of work, I'm into gaming and open source.",
        ]);
    }

    public function down(): void
    {
        Project::where('slug', 'kehla')->delete();
    }
};
