import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Building2, Calendar } from "lucide-react";

export default function Projects() {
  const majorProjects = [
    { company: "Aarti Surfactant Pvt. Ltd, Sector-03, Pithampur (DHAR)", year: "Project & Maintenance - 2010-Till" },
    { company: "Priyanshu Chemical Pvt. Ltd, Sector-03, Pithampur (DHAR)", year: "Till (P & M) - 2010" },
    { company: "Panasonic Energy India Ltd, Sector-03, Pithampur (DHAR)", year: "Project - 2024" },
    { company: "Shri Instulation India Pvt. Ltd, (MP)", year: "Project - 2024" },
    { company: "Ralson tyres Limited, Smart Industrial park, Pithampur", year: "Project - 2021-2024" },
    { company: "Pensol Lubricants Limited, Sector-03, Pithampur (DHAR)", year: "Project - 2021-Till" },
    { company: "SRF Limited, Sector-03, Pithampur (DHAR)", year: "Maintenance - 2024" },
    { company: "ACG-Associated Capsule Pvt. Ltd, Sector-03, Pithampur (DHAR)", year: "Maintenance & Project - 2024-Till" },
    { company: "Unichem Laboratories Limited, Sector-03, Pithampur (DHAR)", year: "2024-Till (Project)" },
    { company: "Apream Alloys India Pvt. Ltd, Sector-03, Pithampur Industrial Area (M.P)", year: "2024-Till (Maintenance & Project)" },
    { company: "Bio Innovation Clad Solution Pvt. Ltd, Sector-03, Pithampur Industrial Area (M.P)", year: "2025-Till (Project)" },
    { company: "Okay Firm Precision Casting Pvt. Ltd, Sector-03, Pithampur Industrial Area DHAR (M.P)", year: "2024-Till (Project)" },
    { company: "SPM Auto comp system Sector-02, DHAR (M.P)", year: "2023-Till (Maintenance)" },
    { company: "Kesar Alloys & Metals Pvt. Ltd, Pithampur DHAR (M.P)", year: "2022-2024 (Project)" },
    { company: "Dhar Automotives Sector-01, Pithampur DHAR (M.P)", year: "2014-2017 (Project)" },
    { company: "Advance Enzymi Tech. Ltd Sector-03, Pithampur Industrial Area (M.P)", year: "2022-2025 (Maintenance)" },
    { company: "Madhur india Exports, Special Economic Zone 1, Indore-Dhar, (M.P)", year: "2017-2020 (Project)" },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Our Major Projects</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Trusted by Leading Industries
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Over the years, we have successfully completed projects for some of the most 
            prestigious companies across various industries, building lasting partnerships 
            based on quality, reliability, and excellence.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="text-center hover-elevate">
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-primary">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2">{majorProjects.length}+</h3>
              <p className="text-muted-foreground">Major Projects</p>
            </CardContent>
          </Card>
          <Card className="text-center hover-elevate">
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-primary">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2">14+</h3>
              <p className="text-muted-foreground">Years of Excellence</p>
            </CardContent>
          </Card>
          <Card className="text-center hover-elevate">
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-primary">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2">100%</h3>
              <p className="text-muted-foreground">Client Satisfaction</p>
            </CardContent>
          </Card>
        </div>

        {/* Projects Table */}
        <Card>
          <CardHeader>
            <h3 className="text-2xl font-bold text-foreground">Our Major Projects</h3>
            <p className="text-muted-foreground">
              A comprehensive list of our completed and ongoing projects
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[70%]">Our Major Projects</TableHead>
                    <TableHead className="w-[30%]">Year</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {majorProjects.map((project, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{project.company}</TableCell>
                      <TableCell>{project.year}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

