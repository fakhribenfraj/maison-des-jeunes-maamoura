"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { clubs } from "@/lib/data/clubs";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Phone, MapPin, Mail, Clock, Send } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  age: z.string().min(1, "Veuillez sélectionner votre âge"),
  phone: z
    .string()
    .regex(/^\d{8}$/, "Le numéro doit contenir 8 chiffres"),
  club: z.string().min(1, "Veuillez sélectionner un club"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const ageGroups = [
  "8-12 ans",
  "13-17 ans",
  "18-25 ans",
  "26+ ans",
];

const contactInfo = [
  {
    icon: Phone,
    label: "Téléphone",
    value: "96 991 189",
    color: "coral",
  },
  {
    icon: MapPin,
    label: "Adresse",
    value: "El Maamoura, Nabeul",
    color: "electric",
  },
  {
    icon: Clock,
    label: "Horaires",
    value: "Ven-Dim après-midi",
    color: "mint",
  },
  {
    icon: Mail,
    label: "Email",
    value: "mjmaamoura@gmail.com",
    color: "amber",
  },
];

export default function ContactPage() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      age: "",
      phone: "",
      club: "",
      message: "",
    },
  });

  function onSubmit(data: FormValues) {
    console.log("Form submitted:", data);
    toast.success("Inscription soumise!", {
      description:
        "Nous vous contacterons bientôt. Merci pour votre intérêt!",
    });
    form.reset();
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-sand py-16">
        <div className="container">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="font-heading text-4xl font-extrabold text-ink">Contactez-nous</h1>
            <p className="font-heading mt-2 text-lg font-medium text-muted-foreground">
              Une question ? Inscrivez-vous à nos clubs
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info & Map */}
            <div className="flex flex-col gap-8">
              {/* Contact Cards */}
              <div className="grid gap-4 sm:grid-cols-2">
                {contactInfo.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Card 
                      key={item.label}
                      style={{ borderRadius: 0, border: '2px solid #0D0D0D', boxShadow: '4px 4px 0 0 #0D0D0D' }}
                    >
                      <CardContent className="flex items-center gap-3 p-4">
                        <div 
                          className={`flex size-12 items-center justify-center border-2 border-ink`}
                          style={{ backgroundColor: `${item.color}20` }}
                        >
                          <IconComponent 
                            className="size-5" 
                            style={{ color: item.color === 'coral' ? '#FF6B5B' : item.color === 'electric' ? '#6366F1' : item.color === 'mint' ? '#10B981' : '#F59E0B' }} 
                          />
                        </div>
                        <div>
                          <p className="font-heading text-xs font-bold uppercase tracking-wider text-muted-foreground">{item.label}</p>
                          <p className="font-heading font-extrabold">{item.value}</p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Map */}
              <Card style={{ borderRadius: 0, border: '2px solid #0D0D0D' }}>
                <CardContent className="p-0">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3237.5!2d10.5!3d36.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1302d5!2sMaamoura!5e0!3m2!1sfr!2stn!4v1"
                    className="h-[300px] w-full"
                    style={{ border: 0, borderRadius: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Carte de localisation - El Maamoura, Nabeul"
                  ></iframe>
                </CardContent>
              </Card>
            </div>

            {/* Form */}
            <Card style={{ borderRadius: 0, border: '2px solid #0D0D0D', boxShadow: '6px 6px 0 0 #0D0D0D' }}>
              <CardHeader>
                <CardTitle className="font-heading text-xl font-extrabold text-ink">
                  Formulaire d'inscription
                </CardTitle>
                <CardDescription className="font-heading font-medium">
                  Remplissez le formulaire ci-dessous pour vous inscrire
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="flex flex-col gap-4"
                  >
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-heading font-bold">Nom complet</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Votre nom" 
                              {...field} 
                              style={{ borderRadius: 0, border: '2px solid #0D0D0D' }}
                              className="font-heading"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-heading font-bold">Tranche d'âge</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger style={{ borderRadius: 0, border: '2px solid #0D0D0D' }} className="font-heading">
                                <SelectValue placeholder="Sélectionnez" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {ageGroups.map((age) => (
                                <SelectItem key={age} value={age} className="font-heading">
                                  {age}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-heading font-bold">Téléphone</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="12 345 678" 
                              {...field} 
                              style={{ borderRadius: 0, border: '2px solid #0D0D0D' }}
                              className="font-heading"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="club"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-heading font-bold">Club interésé</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger style={{ borderRadius: 0, border: '2px solid #0D0D0D' }} className="font-heading">
                                <SelectValue placeholder="Sélectionnez un club" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {clubs.map((club) => (
                                <SelectItem key={club.id} value={club.id} className="font-heading">
                                  {club.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Separator className="bg-ink" />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-heading font-bold">Message (optionnel)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Votre message..."
                              className="min-h-[100px] font-heading"
                              style={{ borderRadius: 0, border: '2px solid #0D0D0D' }}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="font-heading w-full rounded-none border-2 border-ink bg-coral py-6 font-heading text-base font-extrabold uppercase tracking-wider text-ink shadow-hard transition-all hover:bg-ink hover:text-cream"
                    >
                      <Send className="mr-2 size-5" />
                      Envoyer ma demande
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}