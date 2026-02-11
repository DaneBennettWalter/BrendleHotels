import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, Building } from "lucide-react";

const HOTEL_EMAIL = "brendleflats@gmail.com";

const reservationSchema = z.object({
  guestName: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(1, "Phone number is required"),
  roomType: z.string().min(1, "Please select a room type"),
  checkinDate: z.string().min(1, "Check-in date is required"),
  checkoutDate: z.string().min(1, "Check-out date is required"),
  guests: z.number().min(1).max(2),
  specialRequests: z.string().optional(),
});

const inquirySchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(1, "Message is required"),
});

type ReservationFormData = z.infer<typeof reservationSchema>;
type InquiryFormData = z.infer<typeof inquirySchema>;

export default function Contact() {
  const [activeForm, setActiveForm] = useState<"reservation" | "inquiry">("reservation");
  const { toast } = useToast();

  const reservationForm = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      guestName: "",
      email: "",
      phone: "",
      roomType: "",
      checkinDate: "",
      checkoutDate: "",
      guests: 1,
      specialRequests: "",
    },
  });

  const inquiryForm = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      message: "",
    },
  });

  const getRoomDisplayName = (roomType: string) => {
    if (roomType === "single-room") return "Single Room - $160/week";
    if (roomType === "double-room") return "Double Room - $175/week";
    return roomType;
  };

  const onReservationSubmit = (data: ReservationFormData) => {
    const subject = encodeURIComponent(`Reservation Request from ${data.guestName}`);
    const body = encodeURIComponent(
`RESERVATION REQUEST - Hotel Brendle

Guest Information:
------------------
Name: ${data.guestName}
Email: ${data.email}
Phone: ${data.phone}

Reservation Details:
-------------------
Room Type: ${getRoomDisplayName(data.roomType)}
Check-in Date: ${data.checkinDate}
Check-out Date: ${data.checkoutDate}
Number of Guests: ${data.guests}

Special Requests:
----------------
${data.specialRequests || "None"}

---
$150 deposit required to confirm reservation.
`
    );
    
    window.location.href = `mailto:${HOTEL_EMAIL}?subject=${subject}&body=${body}`;
    
    toast({
      title: "Opening Email",
      description: "Your email app will open with the reservation details. Just hit send!",
    });
  };

  const onInquirySubmit = (data: InquiryFormData) => {
    const subject = encodeURIComponent(`Inquiry from ${data.firstName} ${data.lastName}`);
    const body = encodeURIComponent(
`GENERAL INQUIRY - Hotel Brendle

From: ${data.firstName} ${data.lastName}
Email: ${data.email}

Message:
--------
${data.message}
`
    );
    
    window.location.href = `mailto:${HOTEL_EMAIL}?subject=${subject}&body=${body}`;
    
    toast({
      title: "Opening Email",
      description: "Your email app will open with your message. Just hit send!",
    });
  };

  return (
    <section id="contact" className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-secondary">
            Plan Your Historic Stay
          </h2>
          <div className="ornate-divider" />
          <p className="text-lg opacity-90 max-w-2xl mx-auto leading-relaxed">
            Experience the warmth of Texas hospitality at our historic landmark since 1914.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Hotel Brendle Contact */}
            <Card className="heritage-shadow vintage-border bg-card text-card-foreground">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Building className="text-3xl text-secondary mr-4" />
                  <h3 className="font-playfair text-2xl font-bold text-primary">Hotel Brendle</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="text-secondary mr-3 mt-1 h-5 w-5" />
                    <div>
                      <div className="font-semibold">Address</div>
                      <div>601 East Avenue A<br />Robstown, TX 78380</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Phone className="text-secondary mr-3 h-5 w-5" />
                    <div>
                      <div className="font-semibold">Phone</div>
                      <div>(361) 236-7726</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Mail className="text-secondary mr-3 h-5 w-5" />
                    <div>
                      <div className="font-semibold">Email</div>
                      <div>brendleflats@gmail.com</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hours */}
            <Card className="heritage-shadow vintage-border bg-card text-card-foreground">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Clock className="text-3xl text-secondary mr-4" />
                  <h3 className="font-playfair text-2xl font-bold text-primary">Hours</h3>
                </div>
                
                <div className="space-y-2">
                  <p>Front Desk: 24/7</p>
                  <p>Check-in: 3:00 PM</p>
                  <p>Check-out: 11:00 AM</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Forms */}
          <div className="space-y-8">
            {/* Form Toggle */}
            <div className="flex bg-card rounded-lg p-1">
              <Button
                variant={activeForm === "reservation" ? "default" : "ghost"}
                onClick={() => setActiveForm("reservation")}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-reservation-tab"
              >
                Make Reservation
              </Button>
              <Button
                variant={activeForm === "inquiry" ? "default" : "ghost"}
                onClick={() => setActiveForm("inquiry")}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-inquiry-tab"
              >
                General Inquiry
              </Button>
            </div>

            {/* Reservation Form */}
            {activeForm === "reservation" && (
              <Card className="heritage-shadow vintage-border bg-card text-card-foreground">
                <CardContent className="p-8">
                  <h3 className="font-playfair text-2xl font-bold text-primary mb-6 text-center">
                    Reservation Request
                  </h3>
                  
                  <Form {...reservationForm}>
                    <form onSubmit={reservationForm.handleSubmit(onReservationSubmit)} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <FormField
                          control={reservationForm.control}
                          name="checkinDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Check-in Date</FormLabel>
                              <FormControl>
                                <Input type="date" data-testid="input-checkin-date" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={reservationForm.control}
                          name="checkoutDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Check-out Date</FormLabel>
                              <FormControl>
                                <Input type="date" data-testid="input-checkout-date" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <FormField
                          control={reservationForm.control}
                          name="guests"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Guests</FormLabel>
                              <Select onValueChange={(value) => field.onChange(parseInt(value))} defaultValue={field.value.toString()}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-guests">
                                    <SelectValue />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="1">1 Guest</SelectItem>
                                  <SelectItem value="2">2 Guests</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={reservationForm.control}
                          name="roomType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Room Type</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-room-type">
                                    <SelectValue placeholder="Select room type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="single-room">Single Room - $160/week</SelectItem>
                                  <SelectItem value="double-room">Double Room - $175/week</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={reservationForm.control}
                        name="guestName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your full name" data-testid="input-guest-name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={reservationForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="Enter your email" data-testid="input-email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={reservationForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="Enter your phone number" data-testid="input-phone" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={reservationForm.control}
                        name="specialRequests"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Special Requests</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Any special requests or notes..."
                                className="resize-none"
                                rows={4}
                                data-testid="textarea-special-requests"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        className="w-full btn-heritage"
                        data-testid="button-submit-reservation"
                      >
                        Submit Reservation Request
                      </Button>

                      <p className="text-sm text-muted-foreground text-center">
                        This will open your email app with the reservation details. Just hit send!
                      </p>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            )}

            {/* General Inquiry Form */}
            {activeForm === "inquiry" && (
              <Card className="heritage-shadow vintage-border bg-card text-card-foreground">
                <CardContent className="p-8">
                  <h3 className="font-playfair text-2xl font-bold text-primary mb-6 text-center">
                    General Inquiry
                  </h3>
                  
                  <Form {...inquiryForm}>
                    <form onSubmit={inquiryForm.handleSubmit(onInquirySubmit)} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={inquiryForm.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name</FormLabel>
                              <FormControl>
                                <Input data-testid="input-first-name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={inquiryForm.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name</FormLabel>
                              <FormControl>
                                <Input data-testid="input-last-name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={inquiryForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" data-testid="input-inquiry-email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={inquiryForm.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea 
                                rows={4}
                                className="resize-none"
                                data-testid="textarea-message"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        className="w-full btn-heritage"
                        data-testid="button-submit-inquiry"
                      >
                        Send Inquiry
                      </Button>

                      <p className="text-sm text-muted-foreground text-center">
                        This will open your email app with your message. Just hit send!
                      </p>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
