
"use client";

import { useEffect, useRef, useState } from "react";
import { subjects } from "@/lib/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { ThreeViewer } from "@/components/learning/three-viewer";
import { Card, CardContent } from "@/components/ui/card";

// Get a model URL from our data to display
const defaultModel = subjects[0]?.topics[0]?.modelUrl || '';

export default function ARPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const [selectedModel, setSelectedModel] = useState(defaultModel);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error("Camera API not available.");
        setHasCameraPermission(false);
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasCameraPermission(true);
      } catch (error) {
        console.error("Error accessing camera:", error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);

  return (
    <div className="flex h-[calc(100vh-8rem)] w-full flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-2xl font-bold">AR Experience</h1>
            <p className="text-muted-foreground">View 3D models in your environment.</p>
        </div>
        <div className="flex items-center gap-2">
            <Select onValueChange={setSelectedModel} defaultValue={selectedModel}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select a model" />
              </SelectTrigger>
              <SelectContent>
                {subjects.flatMap(s => s.topics).filter(t=>t.modelUrl).map(topic => (
                  <SelectItem key={topic.id} value={topic.modelUrl!}>{topic.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
        </div>
      </div>
      <Card className="relative flex-1 overflow-hidden">
        <CardContent className="p-0 h-full w-full">
          {hasCameraPermission && (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="absolute left-0 top-0 h-full w-full object-cover"
            />
          )}
           <div className="absolute inset-0 bg-black/10">
             {selectedModel && (
                <ThreeViewer modelUrl={selectedModel} />
             )}
           </div>
           {!hasCameraPermission && (
             <div className="absolute inset-0 flex items-center justify-center p-4 bg-background">
                <Alert variant="destructive" className="max-w-md">
                  <AlertTitle>Camera Access Required</AlertTitle>
                  <AlertDescription>
                    Please allow camera access in your browser to use the AR feature. You can still view the 3D models without the camera.
                  </AlertDescription>
                </Alert>
             </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
