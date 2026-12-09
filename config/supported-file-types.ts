/** A kind of file that can be uploaded as evidence. */
export interface SupportedFileType {
  extension: string;
  description: string;
  category: string;
}

const type = (
  extension: string,
  description: string,
  category: string,
): SupportedFileType => ({ extension, description, category });

/**
 * The file types listed on the "Supported file format" page.
 * TODO: the rows down to "m4v" are copied from the design, which is cut off
 * there. The rest are common types added so the list is usable. Replace the
 * whole list with the types the upload API really accepts.
 */
export const SUPPORTED_FILE_TYPES: SupportedFileType[] = [
  type("3ga", "3GP Audio File", "Audio"),
  type("3gp", "3GP Audio File", "Audio"),
  type("3gpp", "3GPP Multimedia File", "Movie"),
  type("7z", "7Z Zipped File", "Compressed Folder"),
  type("ARF", "Advanced Recording File", "Movie"),
  type("IND", "Thumbnails Index File", "Picture"),
  type("M3U8", "M3U8 video file", "Movie"),
  type("PKT", "Cisco Packet Tracer", "Miscellaneous"),
  type("PKZ", "Cisco Packet Tracer", "Miscellaneous"),
  type("TS", "TS Video file", "Movie"),
  type("aac", "Apple audio codec", "Audio"),
  type("accdb", "Microsoft Access Database", "Database"),
  type("aiff", "Audio Interchange File Format", "Audio"),
  type("amr", "Adaptive Multi-Rate Codec File", "Audio"),
  type("arf", "Advanced Recording File", "Movie"),
  type("asf", "Advanced Systems Format File", "Movie"),
  type("au", "Audio", "Audio"),
  type("avi", "Audio Video Interleave File", "Movie"),
  type("awb", "Audio", "Audio"),
  type("bmp", "Bitmap Image File", "Picture"),
  type("cab", "Cabinet File", "Compressed Folder"),
  type("caf", "Core Audio Format (Apple Quicktime)", "Audio"),
  type("cda", "CD Audio Track", "Audio"),
  type("css", "Cascading Style Sheets", "Web page"),
  type("csv", "Comma Separated Values File", "Text"),
  type("data", "binary data", "Miscellaneous"),
  type("doc", "Word Document", "Word"),
  type("docm", "Word 2007 Document", "Word"),
  type("docx", "Microsoft Word Open XML Document", "Word"),
  type("dot", "Microsoft Word Template", "Word"),
  type("dotm", "Word 2007 Macro-Enabled Document Template", "Word"),
  type("dotx", "Word 2007 Template", "Word"),
  type("dss", "Digital Speech Standard File", "Audio"),
  type("dwg", "CAD File", "Miscellaneous"),
  type("fig", "Figma Design", "Web page"),
  type("flv", "Flash Video File", "Movie"),
  type("gan", "Gantt Chart", "Spreadsheet"),
  type("gif", "Graphical Interchange Format File", "Picture"),
  type("heic", "image", "Picture"),
  type("htm", "Web Page", "Web page"),
  type("html", "Hypertext Markup Language File", "Web page"),
  type("iam", "Autodesk Inventor Assembly Model File", "Miscellaneous"),
  type("ics", "Calendar Data", "Text"),
  type("idw", "Autodesk Inventor Drawing File", "Miscellaneous"),
  type("indd", "Indesign files", "Picture"),
  type("ipt", "InterPaint Multicolor Image File", "Picture"),
  type("jp2", "JPEG 2000 Image File", "Picture"),
  type("jpeg", "JPEG Image File", "Picture"),
  type("jpg", "JPEG Image File", "Picture"),
  type("json", "json", "Miscellaneous"),
  type("key", "Apple Keynote Slides", "Publisher"),
  type("m2ts", "AVCHD Video", "Movie"),
  type("m3u", "Audio", "Audio"),
  type("m4a", "M4A Audio", "Audio"),
  type("m4v", "M4V Video File", "Movie"),
  // Not in the design, which ends at "m4v". See the note above.
  type("mov", "Apple QuickTime Movie", "Movie"),
  type("mp3", "MP3 Audio File", "Audio"),
  type("mp4", "MPEG-4 Video File", "Movie"),
  type("odt", "OpenDocument Text Document", "Word"),
  type("pdf", "Portable Document Format File", "PDF"),
  type("png", "Portable Network Graphic", "Picture"),
  type("ppt", "PowerPoint Presentation", "PowerPoint"),
  type("pptx", "PowerPoint Open XML Presentation", "PowerPoint"),
  type("rtf", "Rich Text Format File", "Text"),
  type("tif", "Tagged Image File", "Picture"),
  type("txt", "Plain Text File", "Text"),
  type("wav", "WAVE Audio File", "Audio"),
  type("wmv", "Windows Media Video File", "Movie"),
  type("xls", "Excel Spreadsheet", "Spreadsheet"),
  type("xlsx", "Microsoft Excel Open XML Spreadsheet", "Spreadsheet"),
  type("zip", "Zipped File", "Compressed Folder"),
];
