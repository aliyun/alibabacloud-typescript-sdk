// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class CreateDocParserJobAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The agent name.
   * 
   * @example
   * codex
   */
  agentName?: string;
  /**
   * @remarks
   * The language hint for Automatic Speech Recognition (ASR). Valid values: auto, zh, and en. Default value: auto. When auto is used, the language field in the result is empty.
   * 
   * @example
   * zh
   */
  asrLanguage?: string;
  /**
   * @remarks
   * Specifies whether to output segmented audio clips to OSS. Default value: true.
   * 
   * @example
   * true
   */
  audioClipOutput?: boolean;
  /**
   * @remarks
   * The audio chunk window duration in seconds. This parameter takes effect only for pure audio. Valid values: 10 to 600. If this parameter is passed in a video request, an InvalidParameter error is returned.
   * 
   * @example
   * 200
   */
  audioWindowSeconds?: number;
  /**
   * @remarks
   * Specifies whether to generate a one-sentence summary for each segment. Default value: true.
   * 
   * @example
   * true
   */
  chunkSummary?: boolean;
  /**
   * @remarks
   * Specifies whether to extract the table of contents and section structure of the document. Default value: false.
   * 
   * @example
   * false
   */
  documentStructure?: boolean;
  /**
   * @remarks
   * The format of the input file. Valid values:
   * 
   * - **pdf**: PDF file.
   * 
   * - **docx**: Word document (DOCX format).
   * 
   * - **doc**: Word document (DOC format).
   * 
   * - **pptx**: PowerPoint presentation (PPTX format).
   * 
   * - **ppt**: PowerPoint presentation (PPT format).
   * 
   * - **txt**: Plain text file.
   * 
   * - **md**: Markdown file.
   * 
   * - **png**: PNG image.
   * 
   * - **jpg**: JPG image.
   * 
   * - **jpeg**: JPEG image.
   * 
   * This parameter is required.
   * 
   * @example
   * pdf
   */
  fileFormat?: string;
  /**
   * @remarks
   * The name of the file. The name must include the file name extension.
   * 
   * This parameter is required.
   * 
   * @example
   * document.pdf
   */
  fileName?: string;
  /**
   * @remarks
   * The HTTP or HTTPS URL of the file to be parsed.
   * > SDKs in various languages also provide the `CreateDocParserJobAdvance` method, which allows you to directly pass a local file stream (such as InputStream in Java) without uploading the file to OSS and constructing a FileUrl in advance. When you use the Advance method, use the `FileUrlObject` parameter (file stream) instead of the `FileUrl` parameter (URL string), and keep other request parameters unchanged. The SDK automatically performs the following operations:
   * > 1. Obtains temporary OSS upload credentials.
   * > 2. Uploads the file stream directly to OSS.
   * > 3. Calls the CreateDocParserJob operation by using the generated OSS URL.
   * 
   * @example
   * https://xxx.oss-cn-beijing.aliyuncs.com/document.pdf?Expires=xxx&OSSAccessKeyId=xxx&Signature=xxx
   */
  fileUrlObject?: Readable;
  /**
   * @remarks
   * Specifies whether to output the original images of keyframes to OSS. This parameter takes effect only for videos. Default value: true. The media references in the result are oss:// protocol addresses, and the caller must have OSS permissions to read them.
   * 
   * @example
   * true
   */
  frameOutput?: boolean;
  /**
   * @remarks
   * Specifies whether to generate a global summary for the entire media. Default value: true.
   * 
   * @example
   * true
   */
  globalSummary?: boolean;
  /**
   * @remarks
   * The image hosting mode. Valid values: ignore, base64, placeholder, and oss. Default value: oss. In oss mode, image links are returned in the body text.
   * 
   * @example
   * ignore
   */
  imageMode?: string;
  /**
   * @remarks
   * Specifies whether to generate image understanding text. Valid values: full and none. Default value: full.
   * 
   * @example
   * full
   */
  imageUnderstanding?: string;
  /**
   * @remarks
   * The media chunk interval in seconds. This parameter takes effect only for videos. It specifies the duration of each segment in seconds when the interval strategy is used. Valid values: 5 to 600.
   * 
   * @example
   * 200
   */
  mediaChunkIntervalSeconds?: number;
  /**
   * @remarks
   * The chunking strategy. This parameter takes effect only for videos. Valid values: scene and interval. Default value: scene. In scene mode, the video is chunked by scene. In interval mode, the video is chunked at fixed intervals.
   * 
   * @example
   * scene
   */
  mediaChunkStrategy?: string;
  /**
   * @remarks
   * The number of frames extracted per minute. This parameter takes effect only for videos. Valid values: 0 to 30. A value of 0 indicates that the dynamic frame budget is disabled.
   * 
   * @example
   * 200
   */
  mediaFramesPerMinute?: number;
  /**
   * @remarks
   * The maximum media frame budget. This parameter takes effect only for videos. It specifies the upper limit of the frame budget. Valid values: 1 to 600. If the lower limit is also set, the lower limit cannot be greater than the upper limit.
   * 
   * @example
   * 200
   */
  mediaMaxFrameBudget?: number;
  /**
   * @remarks
   * The minimum media frame budget. This parameter takes effect only for videos. It specifies the lower limit of the frame budget. Valid values: 1 to 600. If the upper limit is also set, the lower limit cannot be greater than the upper limit.
   * 
   * @example
   * 100
   */
  mediaMinFrameBudget?: number;
  /**
   * @remarks
   * The OSS file URL.
   * 
   * @example
   * https://pop-file-upload-cn-beijing.oss-cn-beijing.aliyuncs.com/121852226****
   */
  ossFileUrl?: string;
  /**
   * @remarks
   * The output format of the parsing result. Valid values:
   * 
   * - **markdown**: Markdown format.
   * 
   * This parameter is required.
   * 
   * @example
   * markdown
   */
  outputFormat?: string;
  /**
   * @remarks
   * The parsing scene. This parameter takes effect only for document and image parsing. Valid values: general and formula_ocr. Default value: general. In formula_ocr mode, full-page OCR is performed, and formulas are output in LaTeX format.
   * 
   * @example
   * formula_ocr
   */
  parseScene?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * Reserved for system use. You do not need to specify this parameter.
   * 
   * @example
   * {}
   */
  reserved?: { [key: string]: any };
  /**
   * @remarks
   * The response mode. Valid values: async and sync. Default value: async. In async mode, only the JobId is returned, and the caller must poll for the result. In sync mode, the parsing result is returned synchronously within the same request. For more information, see the response description below.
   * 
   * @example
   * sync
   */
  responseMode?: string;
  /**
   * @remarks
   * The result return method. Valid values: content and url. Default value: content. In content mode, the Markdown body text is returned. In url mode, a temporary OSS download URL is returned.
   * 
   * @example
   * content
   */
  resultType?: string;
  /**
   * @remarks
   * The table format. Valid values: html and markdown. Default value: markdown.
   * 
   * @example
   * html
   */
  tableFormat?: string;
  static names(): { [key: string]: string } {
    return {
      agentName: 'AgentName',
      asrLanguage: 'AsrLanguage',
      audioClipOutput: 'AudioClipOutput',
      audioWindowSeconds: 'AudioWindowSeconds',
      chunkSummary: 'ChunkSummary',
      documentStructure: 'DocumentStructure',
      fileFormat: 'FileFormat',
      fileName: 'FileName',
      fileUrlObject: 'FileUrl',
      frameOutput: 'FrameOutput',
      globalSummary: 'GlobalSummary',
      imageMode: 'ImageMode',
      imageUnderstanding: 'ImageUnderstanding',
      mediaChunkIntervalSeconds: 'MediaChunkIntervalSeconds',
      mediaChunkStrategy: 'MediaChunkStrategy',
      mediaFramesPerMinute: 'MediaFramesPerMinute',
      mediaMaxFrameBudget: 'MediaMaxFrameBudget',
      mediaMinFrameBudget: 'MediaMinFrameBudget',
      ossFileUrl: 'OssFileUrl',
      outputFormat: 'OutputFormat',
      parseScene: 'ParseScene',
      regionId: 'RegionId',
      reserved: 'Reserved',
      responseMode: 'ResponseMode',
      resultType: 'ResultType',
      tableFormat: 'TableFormat',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentName: 'string',
      asrLanguage: 'string',
      audioClipOutput: 'boolean',
      audioWindowSeconds: 'number',
      chunkSummary: 'boolean',
      documentStructure: 'boolean',
      fileFormat: 'string',
      fileName: 'string',
      fileUrlObject: 'Readable',
      frameOutput: 'boolean',
      globalSummary: 'boolean',
      imageMode: 'string',
      imageUnderstanding: 'string',
      mediaChunkIntervalSeconds: 'number',
      mediaChunkStrategy: 'string',
      mediaFramesPerMinute: 'number',
      mediaMaxFrameBudget: 'number',
      mediaMinFrameBudget: 'number',
      ossFileUrl: 'string',
      outputFormat: 'string',
      parseScene: 'string',
      regionId: 'string',
      reserved: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      responseMode: 'string',
      resultType: 'string',
      tableFormat: 'string',
    };
  }

  validate() {
    if(this.reserved) {
      $dara.Model.validateMap(this.reserved);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

