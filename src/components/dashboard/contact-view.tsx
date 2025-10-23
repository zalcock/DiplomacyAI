'use client';

import type { Contact } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import {
  Briefcase,
  GraduationCap,
  Heart,
  Languages,
  Linkedin,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BioGenerator } from './bio-generator';
import { Separator } from '../ui/separator';

interface ContactViewProps {
  contact: Contact;
  initialTalkingPoints: string[];
  professionalData: string;
}

export function ContactView({
  contact,
  initialTalkingPoints,
  professionalData,
}: ContactViewProps) {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-1">
        <Card>
          <CardHeader className="items-center">
            <Image
              src={contact.avatarUrl}
              alt={contact.name}
              width={100}
              height={100}
              className="rounded-full"
            />
            <CardTitle className="font-headline text-2xl">{contact.name}</CardTitle>
            <CardDescription>{contact.title}</CardDescription>
            <Link
              href={contact.linkedinProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn Profile
            </Link>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <InfoSection icon={Briefcase} title="Current Position">
              <p>{contact.currentPosition}</p>
            </InfoSection>
            <InfoSection icon={Briefcase} title="Past Roles">
              <ul className="list-disc pl-5">
                {contact.pastRoles.map((role, i) => (
                  <li key={i}>{role}</li>
                ))}
              </ul>
            </InfoSection>
            <InfoSection icon={GraduationCap} title="Education">
              <ul className="list-disc pl-5">
                {contact.education.map((edu, i) => (
                  <li key={i}>{edu}</li>
                ))}
              </ul>
            </InfoSection>
            <InfoSection icon={Users} title="Memberships">
              <div className="flex flex-wrap gap-2">
                {contact.memberships.map((item) => (
                  <Badge variant="secondary" key={item}>
                    {item}
                  </Badge>
                ))}
              </div>
            </InfoSection>
            <InfoSection icon={Languages} title="Languages">
              <div className="flex flex-wrap gap-2">
                {contact.languages.map((item) => (
                  <Badge variant="secondary" key={item}>
                    {item}
                  </Badge>
                ))}
              </div>
            </InfoSection>
            <InfoSection icon={Heart} title="Interests">
              <div className="flex flex-wrap gap-2">
                {contact.interests.map((item) => (
                  <Badge variant="secondary" key={item}>
                    {item}
                  </Badge>
                ))}
              </div>
            </InfoSection>
          </CardContent>
        </Card>
      </div>
      <div className="space-y-6 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">AI-Generated Biography</CardTitle>
            <CardDescription>
              Generate a concise bio for your contact.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BioGenerator professionalData={professionalData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Rapport Talking Points</CardTitle>
            <CardDescription>
              AI-suggested conversation starters to build rapport.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {initialTalkingPoints.map((point, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-accent">◆</span>
                <p className="flex-1">{point}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InfoSection({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-2 flex items-center gap-2 font-semibold text-foreground">
        <Icon className="h-4 w-4 text-primary" />
        {title}
      </h3>
      <div className="pl-6 text-muted-foreground">{children}</div>
    </div>
  );
}
