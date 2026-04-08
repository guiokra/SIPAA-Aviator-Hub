import { useState, useCallback, useRef, memo } from "react";
import { uploadFgr } from "@/lib/fgr-storage";
import "../styles/fgr.css";

// keep existing content below unchanged
