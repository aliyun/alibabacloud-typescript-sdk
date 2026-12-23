// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Address } from "./Address";
import { Image } from "./Image";
import { AudioStream } from "./AudioStream";
import { CroppingSuggestion } from "./CroppingSuggestion";
import { Element } from "./Element";
import { Figure } from "./Figure";
import { ImageScore } from "./ImageScore";
import { Insights } from "./Insights";
import { Label } from "./Label";
import { OCRContents } from "./Ocrcontents";
import { SceneElement } from "./SceneElement";
import { SubtitleStream } from "./SubtitleStream";
import { VideoStream } from "./VideoStream";


export class File extends $dara.Model {
  /**
   * @remarks
   * The allowed origins for cross-origin requests.
   */
  accessControlAllowOrigin?: string;
  /**
   * @remarks
   * The allowed methods for the cross-origin request.
   */
  accessControlRequestMethod?: string;
  /**
   * @remarks
   * The address information.
   */
  addresses?: Address[];
  /**
   * @remarks
   * The album.
   */
  album?: string;
  /**
   * @remarks
   * The album artist.
   */
  albumArtist?: string;
  /**
   * @remarks
   * The artist.
   */
  artist?: string;
  /**
   * @remarks
   * The cover images for the audio.
   */
  audioCovers?: Image[];
  /**
   * @remarks
   * A list of audio streams.
   */
  audioStreams?: AudioStream[];
  /**
   * @remarks
   * The bitrate, in bit/s.
   */
  bitrate?: number;
  /**
   * @remarks
   * The web cache behavior that the browser should use when the object is downloaded.
   * 
   * This parameter is returned only if the Cache-Control HTTP header is set for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   */
  cacheControl?: string;
  /**
   * @remarks
   * The composer.
   */
  composer?: string;
  /**
   * @remarks
   * The name of the object when it is downloaded.
   * 
   * This parameter is returned only if the Content-Disposition HTTP header is set for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   */
  contentDisposition?: string;
  /**
   * @remarks
   * The content encoding format of the object when it is downloaded.
   * 
   * This parameter is returned only if the Content-Encoding HTTP header is set for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   */
  contentEncoding?: string;
  /**
   * @remarks
   * The language of the object content.
   * 
   * This parameter is returned only if the Content-Language HTTP header is set for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   */
  contentLanguage?: string;
  /**
   * @remarks
   * The MD5 hash of the object content.
   */
  contentMd5?: string;
  /**
   * @remarks
   * The content type of the file (MIME type).
   */
  contentType?: string;
  /**
   * @remarks
   * The time when the metadata was created. The time is in the RFC3339Nano format.
   */
  createTime?: string;
  /**
   * @remarks
   * The cropping suggestions for the image.
   * 
   * > This feature is not supported.
   */
  croppingSuggestions?: CroppingSuggestion[];
  /**
   * @remarks
   * The custom ID of the file, which you can use to associate the file with an ID in your business system. When the file is indexed into a dataset, this ID is stored as a metadata attribute. We recommend using a globally unique value.
   */
  customId?: string;
  /**
   * @remarks
   * Custom key-value labels for the file. This parameter is optional and can be used to store business-specific data and to filter queries.
   */
  customLabels?: { [key: string]: any };
  /**
   * @remarks
   * The dataset name. For more information, see [Create a dataset](https://help.aliyun.com/document_detail/478160.html).
   */
  datasetName?: string;
  /**
   * @remarks
   * The total duration of the video, in seconds.
   */
  duration?: number;
  /**
   * @remarks
   * An ETag is generated when an object is created. The ETag identifies the content of an object.
   */
  ETag?: string;
  /**
   * @remarks
   * The original EXIF information of the image, stored as a serialized JSON object. For more information, see [Obtain image information](https://help.aliyun.com/document_detail/44975.html).
   */
  EXIF?: string;
  /**
   * @remarks
   * A list of document fragments that match the current search content when you use the SemanticQuery API to perform a semantic search.
   */
  elements?: Element[];
  /**
   * @remarks
   * The number of figures.
   */
  figureCount?: number;
  /**
   * @remarks
   * A list of figures detected by the AI model.
   */
  figures?: Figure[];
  /**
   * @remarks
   * The time when the file was last accessed. The time is in the RFC3339Nano format.
   */
  fileAccessTime?: string;
  /**
   * @remarks
   * The time when the file was created. The time is in the RFC3339Nano format.
   */
  fileCreateTime?: string;
  /**
   * @remarks
   * The hash of the file.
   */
  fileHash?: string;
  /**
   * @remarks
   * The time when the file was last modified. The time is in the RFC3339Nano format.
   */
  fileModifiedTime?: string;
  /**
   * @remarks
   * The name of the file. For an OSS object, this parameter is the ObjectKey.
   */
  filename?: string;
  /**
   * @remarks
   * The full name of the media format.
   */
  formatLongName?: string;
  /**
   * @remarks
   * The name of the media format.
   */
  formatName?: string;
  /**
   * @remarks
   * The height of the image, in pixels (px).
   */
  imageHeight?: number;
  /**
   * @remarks
   * The image score information, detected by an AI model.
   */
  imageScore?: ImageScore;
  /**
   * @remarks
   * The width of the image, in pixels (px).
   */
  imageWidth?: number;
  /**
   * @remarks
   * Summary and description of the file.
   * 
   * > Currently not supported
   * 
   * **if can be null:**
   * true
   */
  insights?: Insights;
  /**
   * @remarks
   * A list of AI-detected labels for the file.
   */
  labels?: Label[];
  /**
   * @remarks
   * The language in BCP 47 format.
   */
  language?: string;
  /**
   * @remarks
   * The GPS latitude and longitude.
   */
  latLong?: string;
  /**
   * @remarks
   * The media type of the file.
   */
  mediaType?: string;
  /**
   * @remarks
   * The OCR results.
   * 
   * > This feature is not supported.
   */
  OCRContents?: OCRContents[];
  /**
   * @remarks
   * The text detected in the image.
   */
  OCRTexts?: string;
  /**
   * @remarks
   * The CRC-64 value of the object.
   */
  OSSCRC64?: string;
  /**
   * @remarks
   * The OSS delete marker.
   */
  OSSDeleteMarker?: string;
  /**
   * @remarks
   * The expiration time of the OSS object.
   * 
   * This parameter is returned only if the Expires HTTP header is set for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   */
  OSSExpiration?: string;
  /**
   * @remarks
   * The type of the OSS object. A common value is `Normal`.
   */
  OSSObjectType?: string;
  /**
   * @remarks
   * The storage class of the OSS object.
   */
  OSSStorageClass?: string;
  /**
   * @remarks
   * The tags of the OSS object.
   * 
   * For more information, see [Object tagging](https://help.aliyun.com/document_detail/106678.html).
   */
  OSSTagging?: { [key: string]: any };
  /**
   * @remarks
   * The number of tags on the OSS object.
   * 
   * This parameter is returned only if tags are set for the OSS object. For more information, see [Object tagging](https://help.aliyun.com/document_detail/106678.html).
   */
  OSSTaggingCount?: number;
  /**
   * @remarks
   * The URI of the OSS file. This parameter is returned only if the URI is a PDS address.
   */
  OSSURI?: string;
  /**
   * @remarks
   * The user-defined metadata of the OSS object.
   * 
   * This parameter is returned only if user-defined metadata is set for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   */
  OSSUserMeta?: { [key: string]: any };
  /**
   * @remarks
   * The version ID of the OSS object.
   * 
   * This parameter is returned only if versioning is enabled for the bucket. For more information, see [Overview of versioning](https://help.aliyun.com/document_detail/109695.html).
   */
  OSSVersionId?: string;
  /**
   * @remarks
   * The access control list (ACL) of the OSS object.
   */
  objectACL?: string;
  /**
   * @remarks
   * The unique ID of the object.
   */
  objectId?: string;
  /**
   * @remarks
   * File index status.
   */
  objectStatus?: string;
  /**
   * @remarks
   * The type of the object. The value is always **file**.
   */
  objectType?: string;
  /**
   * @remarks
   * The rotation value of the image, read from its EXIF data.
   * 
   * This parameter is returned only if this value is available in the EXIF data.
   */
  orientation?: number;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account.
   */
  ownerId?: string;
  /**
   * @remarks
   * The number of pages.
   * 
   * > This feature is not supported.
   */
  pageCount?: number;
  /**
   * @remarks
   * The performer.
   */
  performer?: string;
  /**
   * @remarks
   * The time when the photo was taken.
   */
  produceTime?: string;
  /**
   * @remarks
   * The number of programs in the media container.
   */
  programCount?: number;
  /**
   * @remarks
   * The project name. For more information, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   */
  projectName?: string;
  /**
   * @remarks
   * The reason the file failed to be indexed.
   */
  reason?: string;
  /**
   * @remarks
   * A list of scene elements extracted from the video by the AI model during analysis.
   */
  sceneElements?: SceneElement[];
  /**
   * @remarks
   * Indicates why this file was returned when you use the SemanticQuery API to perform a semantic search.
   */
  semanticTypes?: string[];
  /**
   * @remarks
   * The encryption algorithm of the object.
   * 
   * This parameter is returned only if server-side encryption is enabled for the bucket. For more information, see [Server-side encryption](https://help.aliyun.com/document_detail/31871.html).
   */
  serverSideDataEncryption?: string;
  /**
   * @remarks
   * The server-side encryption method.
   * 
   * This parameter is returned only if server-side encryption is enabled for the bucket. For more information, see [Server-side encryption](https://help.aliyun.com/document_detail/31871.html).
   */
  serverSideEncryption?: string;
  /**
   * @remarks
   * The encryption algorithm used for server-side encryption with customer-provided keys.
   */
  serverSideEncryptionCustomerAlgorithm?: string;
  /**
   * @remarks
   * The ID of the customer master key (CMK) that is managed by KMS.
   * 
   * This parameter is returned only if server-side encryption is enabled for the bucket. For more information, see [Server-side encryption](https://help.aliyun.com/document_detail/31871.html).
   */
  serverSideEncryptionKeyId?: string;
  /**
   * @remarks
   * The size of the file, in bytes.
   */
  size?: number;
  /**
   * @remarks
   * The start time of the first frame, in seconds.
   */
  startTime?: number;
  /**
   * @remarks
   * The number of media streams in the media container.
   */
  streamCount?: number;
  /**
   * @remarks
   * A list of subtitle streams.
   */
  subtitles?: SubtitleStream[];
  /**
   * @remarks
   * The timezone.
   * 
   * > This feature is not supported.
   */
  timezone?: string;
  /**
   * @remarks
   * The title of the file.
   */
  title?: string;
  /**
   * @remarks
   * A reserved parameter.
   * 
   * > This feature is not supported.
   */
  travelClusterId?: string;
  /**
   * @remarks
   * The address of the file.
   * 
   * An OSS URI must be in the `oss://${Bucket}/${Object}` format, where `${Bucket}` is the name of the bucket in the same region as the current project and `${Object}` is the full path to the object, including the file extension.
   * 
   * A PDS URI must be in the `pds://domains/${domain}/drives/${drive}/files/${file}/revisions/${revision}` format.
   */
  URI?: string;
  /**
   * @remarks
   * The time when the metadata was last updated. The time is in the RFC3339Nano format.
   */
  updateTime?: string;
  /**
   * @remarks
   * The height of the video, in pixels (px).
   */
  videoHeight?: number;
  /**
   * @remarks
   * A list of video streams.
   */
  videoStreams?: VideoStream[];
  /**
   * @remarks
   * The width of the video, in pixels (px).
   */
  videoWidth?: number;
  static names(): { [key: string]: string } {
    return {
      accessControlAllowOrigin: 'AccessControlAllowOrigin',
      accessControlRequestMethod: 'AccessControlRequestMethod',
      addresses: 'Addresses',
      album: 'Album',
      albumArtist: 'AlbumArtist',
      artist: 'Artist',
      audioCovers: 'AudioCovers',
      audioStreams: 'AudioStreams',
      bitrate: 'Bitrate',
      cacheControl: 'CacheControl',
      composer: 'Composer',
      contentDisposition: 'ContentDisposition',
      contentEncoding: 'ContentEncoding',
      contentLanguage: 'ContentLanguage',
      contentMd5: 'ContentMd5',
      contentType: 'ContentType',
      createTime: 'CreateTime',
      croppingSuggestions: 'CroppingSuggestions',
      customId: 'CustomId',
      customLabels: 'CustomLabels',
      datasetName: 'DatasetName',
      duration: 'Duration',
      ETag: 'ETag',
      EXIF: 'EXIF',
      elements: 'Elements',
      figureCount: 'FigureCount',
      figures: 'Figures',
      fileAccessTime: 'FileAccessTime',
      fileCreateTime: 'FileCreateTime',
      fileHash: 'FileHash',
      fileModifiedTime: 'FileModifiedTime',
      filename: 'Filename',
      formatLongName: 'FormatLongName',
      formatName: 'FormatName',
      imageHeight: 'ImageHeight',
      imageScore: 'ImageScore',
      imageWidth: 'ImageWidth',
      insights: 'Insights',
      labels: 'Labels',
      language: 'Language',
      latLong: 'LatLong',
      mediaType: 'MediaType',
      OCRContents: 'OCRContents',
      OCRTexts: 'OCRTexts',
      OSSCRC64: 'OSSCRC64',
      OSSDeleteMarker: 'OSSDeleteMarker',
      OSSExpiration: 'OSSExpiration',
      OSSObjectType: 'OSSObjectType',
      OSSStorageClass: 'OSSStorageClass',
      OSSTagging: 'OSSTagging',
      OSSTaggingCount: 'OSSTaggingCount',
      OSSURI: 'OSSURI',
      OSSUserMeta: 'OSSUserMeta',
      OSSVersionId: 'OSSVersionId',
      objectACL: 'ObjectACL',
      objectId: 'ObjectId',
      objectStatus: 'ObjectStatus',
      objectType: 'ObjectType',
      orientation: 'Orientation',
      ownerId: 'OwnerId',
      pageCount: 'PageCount',
      performer: 'Performer',
      produceTime: 'ProduceTime',
      programCount: 'ProgramCount',
      projectName: 'ProjectName',
      reason: 'Reason',
      sceneElements: 'SceneElements',
      semanticTypes: 'SemanticTypes',
      serverSideDataEncryption: 'ServerSideDataEncryption',
      serverSideEncryption: 'ServerSideEncryption',
      serverSideEncryptionCustomerAlgorithm: 'ServerSideEncryptionCustomerAlgorithm',
      serverSideEncryptionKeyId: 'ServerSideEncryptionKeyId',
      size: 'Size',
      startTime: 'StartTime',
      streamCount: 'StreamCount',
      subtitles: 'Subtitles',
      timezone: 'Timezone',
      title: 'Title',
      travelClusterId: 'TravelClusterId',
      URI: 'URI',
      updateTime: 'UpdateTime',
      videoHeight: 'VideoHeight',
      videoStreams: 'VideoStreams',
      videoWidth: 'VideoWidth',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessControlAllowOrigin: 'string',
      accessControlRequestMethod: 'string',
      addresses: { 'type': 'array', 'itemType': Address },
      album: 'string',
      albumArtist: 'string',
      artist: 'string',
      audioCovers: { 'type': 'array', 'itemType': Image },
      audioStreams: { 'type': 'array', 'itemType': AudioStream },
      bitrate: 'number',
      cacheControl: 'string',
      composer: 'string',
      contentDisposition: 'string',
      contentEncoding: 'string',
      contentLanguage: 'string',
      contentMd5: 'string',
      contentType: 'string',
      createTime: 'string',
      croppingSuggestions: { 'type': 'array', 'itemType': CroppingSuggestion },
      customId: 'string',
      customLabels: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      datasetName: 'string',
      duration: 'number',
      ETag: 'string',
      EXIF: 'string',
      elements: { 'type': 'array', 'itemType': Element },
      figureCount: 'number',
      figures: { 'type': 'array', 'itemType': Figure },
      fileAccessTime: 'string',
      fileCreateTime: 'string',
      fileHash: 'string',
      fileModifiedTime: 'string',
      filename: 'string',
      formatLongName: 'string',
      formatName: 'string',
      imageHeight: 'number',
      imageScore: ImageScore,
      imageWidth: 'number',
      insights: Insights,
      labels: { 'type': 'array', 'itemType': Label },
      language: 'string',
      latLong: 'string',
      mediaType: 'string',
      OCRContents: { 'type': 'array', 'itemType': OCRContents },
      OCRTexts: 'string',
      OSSCRC64: 'string',
      OSSDeleteMarker: 'string',
      OSSExpiration: 'string',
      OSSObjectType: 'string',
      OSSStorageClass: 'string',
      OSSTagging: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      OSSTaggingCount: 'number',
      OSSURI: 'string',
      OSSUserMeta: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      OSSVersionId: 'string',
      objectACL: 'string',
      objectId: 'string',
      objectStatus: 'string',
      objectType: 'string',
      orientation: 'number',
      ownerId: 'string',
      pageCount: 'number',
      performer: 'string',
      produceTime: 'string',
      programCount: 'number',
      projectName: 'string',
      reason: 'string',
      sceneElements: { 'type': 'array', 'itemType': SceneElement },
      semanticTypes: { 'type': 'array', 'itemType': 'string' },
      serverSideDataEncryption: 'string',
      serverSideEncryption: 'string',
      serverSideEncryptionCustomerAlgorithm: 'string',
      serverSideEncryptionKeyId: 'string',
      size: 'number',
      startTime: 'number',
      streamCount: 'number',
      subtitles: { 'type': 'array', 'itemType': SubtitleStream },
      timezone: 'string',
      title: 'string',
      travelClusterId: 'string',
      URI: 'string',
      updateTime: 'string',
      videoHeight: 'number',
      videoStreams: { 'type': 'array', 'itemType': VideoStream },
      videoWidth: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.addresses)) {
      $dara.Model.validateArray(this.addresses);
    }
    if(Array.isArray(this.audioCovers)) {
      $dara.Model.validateArray(this.audioCovers);
    }
    if(Array.isArray(this.audioStreams)) {
      $dara.Model.validateArray(this.audioStreams);
    }
    if(Array.isArray(this.croppingSuggestions)) {
      $dara.Model.validateArray(this.croppingSuggestions);
    }
    if(this.customLabels) {
      $dara.Model.validateMap(this.customLabels);
    }
    if(Array.isArray(this.elements)) {
      $dara.Model.validateArray(this.elements);
    }
    if(Array.isArray(this.figures)) {
      $dara.Model.validateArray(this.figures);
    }
    if(this.imageScore && typeof (this.imageScore as any).validate === 'function') {
      (this.imageScore as any).validate();
    }
    if(this.insights && typeof (this.insights as any).validate === 'function') {
      (this.insights as any).validate();
    }
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    if(Array.isArray(this.OCRContents)) {
      $dara.Model.validateArray(this.OCRContents);
    }
    if(this.OSSTagging) {
      $dara.Model.validateMap(this.OSSTagging);
    }
    if(this.OSSUserMeta) {
      $dara.Model.validateMap(this.OSSUserMeta);
    }
    if(Array.isArray(this.sceneElements)) {
      $dara.Model.validateArray(this.sceneElements);
    }
    if(Array.isArray(this.semanticTypes)) {
      $dara.Model.validateArray(this.semanticTypes);
    }
    if(Array.isArray(this.subtitles)) {
      $dara.Model.validateArray(this.subtitles);
    }
    if(Array.isArray(this.videoStreams)) {
      $dara.Model.validateArray(this.videoStreams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

