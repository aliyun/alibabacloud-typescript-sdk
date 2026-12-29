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
   * 
   * @example
   * https://aliyundoc.com
   */
  accessControlAllowOrigin?: string;
  /**
   * @remarks
   * The methods used in actual requests.
   * 
   * @example
   * PUT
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
   * 
   * @example
   * FirstAlbum
   */
  album?: string;
  /**
   * @remarks
   * The album artist.
   * 
   * @example
   * Jane
   */
  albumArtist?: string;
  /**
   * @remarks
   * The artist.
   * 
   * @example
   * Jane
   */
  artist?: string;
  /**
   * @remarks
   * The audio covers.
   */
  audioCovers?: Image[];
  /**
   * @remarks
   * The list of audio streams.
   */
  audioStreams?: AudioStream[];
  /**
   * @remarks
   * The bitrate, in bit/s.
   * 
   * @example
   * 13091201
   */
  bitrate?: number;
  /**
   * @remarks
   * Specifies the web page caching behavior when the object is downloaded.
   * 
   * To set this field, configure the Cache-Control HTTP header for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   * 
   * @example
   * no-cache
   */
  cacheControl?: string;
  /**
   * @remarks
   * The composer.
   * 
   * @example
   * Jane
   */
  composer?: string;
  /**
   * @remarks
   * Specifies the name of the object when it is downloaded.
   * 
   * To set this field, configure the Content-Disposition HTTP header for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   * 
   * @example
   * attachment; filename =test.jpg
   */
  contentDisposition?: string;
  /**
   * @remarks
   * Specifies the content encoding format of the object when it is downloaded.
   * 
   * To set this field, configure the Content-Encoding HTTP header for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   * 
   * @example
   * UTF-8
   */
  contentEncoding?: string;
  /**
   * @remarks
   * The language used for the object content.
   * 
   * To set this field, configure the Content-Language HTTP header for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   * 
   * @example
   * zh-CN
   */
  contentLanguage?: string;
  /**
   * @remarks
   * The MD5 hash value.
   * 
   * @example
   * HZwoCnxPZ/fvhz4oRJ2+Fw==
   */
  contentMd5?: string;
  /**
   * @remarks
   * The content type (MIME type) of the file.
   * 
   * @example
   * image/jpeg
   */
  contentType?: string;
  /**
   * @remarks
   * The timestamp when the metadata was created, in RFC3339Nano format.
   * 
   * @example
   * 2021-06-29T14:50:13.011643661+08:00
   */
  createTime?: string;
  /**
   * @remarks
   * The cropping suggestions for the image.
   * > Not supported.
   */
  croppingSuggestions?: CroppingSuggestion[];
  /**
   * @remarks
   * The custom ID of the file. After the file is indexed into a dataset, this ID is stored as a metadata attribute for the row to associate and map with your business system. You can pass this value based on your business requirements, such as associating a URI with an ID in your system. Pass a globally unique value.
   * 
   * @example
   * member-image-id-0001
   */
  customId?: string;
  /**
   * @remarks
   * Optional. The list of custom labels for the file. Stores custom key names and key-value pairs for your business, which can be used as filters during queries.
   * 
   * @example
   * {
   *       "MemberName": "Tim",
   *       "Enabled": "True",
   *       "ItemCount": "10"
   * }
   */
  customLabels?: { [key: string]: any };
  /**
   * @remarks
   * The name of the dataset. For more information, see [Create a dataset](https://help.aliyun.com/document_detail/478160.html).
   * 
   * @example
   * test-dataset
   */
  datasetName?: string;
  /**
   * @remarks
   * The total duration of the video, in seconds.
   * 
   * @example
   * 15.263000
   */
  duration?: number;
  /**
   * @remarks
   * The ETag generated when the object is created. The ETag is used to identify the content of an object.
   * 
   * @example
   * "1D9C280A7C4F67F7EF873E28449****"
   */
  ETag?: string;
  /**
   * @remarks
   * The original EXIF information of the image, stored in a serialized JSON object format. For more information, see [Obtain image information](https://help.aliyun.com/document_detail/44975.html).
   * 
   * @example
   * {"Compression":{"value":"6"},"DateTime":{"value":"2020:08:19 17:11:11"}}
   */
  EXIF?: string;
  /**
   * @remarks
   * The list of document fragment elements that match the current search content when you use the SemanticQuery API for semantic search.
   */
  elements?: Element[];
  /**
   * @remarks
   * The number of figures.
   * 
   * @example
   * 10
   */
  figureCount?: number;
  /**
   * @remarks
   * The list of figures. Automatically detected by the AI model.
   */
  figures?: Figure[];
  /**
   * @remarks
   * The timestamp when the file was last accessed, in RFC3339Nano format.
   * 
   * @example
   * 2021-06-29T14:50:13.011643661+08:00
   */
  fileAccessTime?: string;
  /**
   * @remarks
   * The timestamp when the file was created, in RFC3339Nano format.
   * 
   * @example
   * 2021-06-29T14:50:13.011643661+08:00
   */
  fileCreateTime?: string;
  /**
   * @remarks
   * The hash value of the file.
   * 
   * @example
   * 1d9c280a7c4f67f7ef873e28449dbe17
   */
  fileHash?: string;
  /**
   * @remarks
   * The timestamp when the file was last modified, in RFC3339Nano format.
   * 
   * @example
   * 2021-06-29T14:50:13.011643661+08:00
   */
  fileModifiedTime?: string;
  /**
   * @remarks
   * The name of the file. For an OSS file, this is the object key.
   * 
   * @example
   * sampleobject.jpg
   */
  filename?: string;
  /**
   * @remarks
   * The full name of the media format.
   * 
   * @example
   * QuickTime / MOV
   */
  formatLongName?: string;
  /**
   * @remarks
   * The name of the media format.
   * 
   * @example
   * mov
   */
  formatName?: string;
  /**
   * @remarks
   * The height of the image, in pixels.
   * 
   * @example
   * 500
   */
  imageHeight?: number;
  /**
   * @remarks
   * The image scoring information. Automatically detected by the AI model.
   */
  imageScore?: ImageScore;
  /**
   * @remarks
   * The width of the image, in pixels.
   * 
   * @example
   * 270
   */
  imageWidth?: number;
  /**
   * @remarks
   * The summary and description of the file.
   * > Not supported.
   * 
   * **if can be null:**
   * true
   */
  insights?: Insights;
  /**
   * @remarks
   * The list of file label information. Automatically detected by the AI model.
   */
  labels?: Label[];
  /**
   * @remarks
   * The language, in BCP 47 format.
   * 
   * @example
   * eng
   */
  language?: string;
  /**
   * @remarks
   * The GPS latitude and longitude information.
   * 
   * @example
   * 30.134390,120.074997
   */
  latLong?: string;
  /**
   * @remarks
   * The media type of the file.
   * 
   * @example
   * image
   */
  mediaType?: string;
  /**
   * @remarks
   * The OCR recognition results.
   * > Not supported.
   */
  OCRContents?: OCRContents[];
  /**
   * @remarks
   * The text detected in the image.
   * 
   * @example
   * Alibaba Cloud IMM
   */
  OCRTexts?: string;
  /**
   * @remarks
   * The CRC64 value.
   * 
   * @example
   * 559890638950338001
   */
  OSSCRC64?: string;
  /**
   * @remarks
   * The OSS delete marker.
   * 
   * @example
   * CAEQMhiBgIDXiaaB0BYiIGQzYmRkZGUxMTM1ZDRjOTZhNjk4YjRjMTAyZjhl****
   */
  OSSDeleteMarker?: string;
  /**
   * @remarks
   * The OSS expiration time.
   * 
   * To set this field, configure the Expires HTTP header for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   * 
   * @example
   * 2120-01-01T12:00:00.000Z
   */
  OSSExpiration?: string;
  /**
   * @remarks
   * The OSS object type. Generally, the value is `Normal`.
   * 
   * @example
   * Normal
   */
  OSSObjectType?: string;
  /**
   * @remarks
   * The OSS bucket type.
   * 
   * @example
   * Standard
   */
  OSSStorageClass?: string;
  /**
   * @remarks
   * The OSS object tags.
   * 
   * For more information, see [Object tagging](https://help.aliyun.com/document_detail/106678.html).
   * 
   * @example
   * {"key": "val"}
   */
  OSSTagging?: { [key: string]: any };
  /**
   * @remarks
   * The number of OSS object tags.
   * 
   * To set this field, configure the tags for the OSS object. For more information, see [Object tagging](https://help.aliyun.com/document_detail/106678.html).
   * 
   * @example
   * 2
   */
  OSSTaggingCount?: number;
  /**
   * @remarks
   * The URI path of the OSS file. Used only when the URI is a PDS address.
   * 
   * @example
   * oss://examplebucket/sampleobject.jpg
   */
  OSSURI?: string;
  /**
   * @remarks
   * The custom metadata of the OSS object.
   * 
   * To set this field, configure the custom metadata for the OSS object. For more information, see [Manage object metadata](https://help.aliyun.com/document_detail/31859.html).
   * 
   * @example
   * {"key": "val"}
   */
  OSSUserMeta?: { [key: string]: any };
  /**
   * @remarks
   * The OSS file version.
   * 
   * To use this field, enable versioning for the OSS bucket. For more information, see [Versioning overview](https://help.aliyun.com/document_detail/109695.html).
   * 
   * @example
   * CAEQNhiBgMDJgZCA0BYiIDc4MGZjZGI2OTBjOTRmNTE5NmU5NmFhZjhjYmY0****
   */
  OSSVersionId?: string;
  /**
   * @remarks
   * The ACL of the OSS object.
   * 
   * @example
   * default
   */
  objectACL?: string;
  /**
   * @remarks
   * The unique ID of the object.
   * 
   * @example
   * 75d5de2c50754e3dadd5c35dbca5f9949369e37eb342a73821f690c94c36c7f7
   */
  objectId?: string;
  /**
   * @remarks
   * The file status.
   * 
   * @example
   * Indexed
   */
  objectStatus?: string;
  /**
   * @remarks
   * The object type. The value is fixed as **file**.
   * 
   * @example
   * file
   */
  objectType?: string;
  /**
   * @remarks
   * The image orientation value, obtained from the EXIF information.
   * 
   * If the EXIF information of the image does not contain this information, this parameter is not returned in the response.
   * 
   * @example
   * 0
   */
  orientation?: number;
  /**
   * @remarks
   * The Alibaba Cloud account ID.
   * 
   * @example
   * 102321002467****
   */
  ownerId?: string;
  /**
   * @remarks
   * The number of pages.
   * > Not supported.
   * 
   * @example
   * 5
   */
  pageCount?: number;
  /**
   * @remarks
   * The performer.
   * 
   * @example
   * Jane
   */
  performer?: string;
  /**
   * @remarks
   * The time when the photo was taken.
   * 
   * @example
   * 2021-06-29T14:50:13.011643661+08:00
   */
  produceTime?: string;
  /**
   * @remarks
   * The number of programs in the media container.
   * 
   * @example
   * 1
   */
  programCount?: number;
  /**
   * @remarks
   * The name of the project. For more information, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   * 
   * @example
   * test-project
   */
  projectName?: string;
  /**
   * @remarks
   * The reason why file indexing failed.
   * 
   * @example
   * [InternalError] The request has been failed due to some unknown error. status: 500, requestId: CC5ACFBD-BB7A-496D-A9D6-****
   */
  reason?: string;
  /**
   * @remarks
   * The list of video scene elements extracted after a large AI model analyzes the video.
   */
  sceneElements?: SceneElement[];
  /**
   * @remarks
   * The list of reasons why the current file is retrieved when you use the SemanticQuery API for semantic search.
   */
  semanticTypes?: string[];
  /**
   * @remarks
   * The encryption algorithm of the object.
   * 
   * To use this field, you must configure server-side encryption for the OSS bucket. For more information, see [Server-side encryption](https://help.aliyun.com/document_detail/31871.html).
   * 
   * @example
   * SM4
   */
  serverSideDataEncryption?: string;
  /**
   * @remarks
   * The server-side encryption method.
   * 
   * To use this field, you must configure server-side encryption for the OSS bucket. For more information, see [Server-side encryption](https://help.aliyun.com/document_detail/31871.html).
   * 
   * @example
   * AES256
   */
  serverSideEncryption?: string;
  /**
   * @remarks
   * The encryption algorithm used for custom server-side encryption of files.
   * 
   * @example
   * SM4
   */
  serverSideEncryptionCustomerAlgorithm?: string;
  /**
   * @remarks
   * The customer master key (CMK) managed by KMS.
   * 
   * To use this field, you must configure server-side encryption for the OSS bucket. For more information, see [Server-side encryption](https://help.aliyun.com/document_detail/31871.html).
   * 
   * @example
   * 9468da86-3509-4f8d-a61e-6eab1eac****
   */
  serverSideEncryptionKeyId?: string;
  /**
   * @remarks
   * The size of the file, in bytes.
   * 
   * @example
   * 1000
   */
  size?: number;
  /**
   * @remarks
   * The time of the first frame, in seconds.
   * 
   * @example
   * 0.000000
   */
  startTime?: number;
  /**
   * @remarks
   * The number of media streams in the media container.
   * 
   * @example
   * 1
   */
  streamCount?: number;
  /**
   * @remarks
   * The list of subtitle streams.
   */
  subtitles?: SubtitleStream[];
  /**
   * @remarks
   * The time zone.
   * > Not supported.
   * 
   * @example
   * ""
   */
  timezone?: string;
  /**
   * @remarks
   * The title of the file.
   * 
   * @example
   * test
   */
  title?: string;
  /**
   * @remarks
   * The reserved parameter.
   * > Not supported.
   * 
   * @example
   * -
   */
  travelClusterId?: string;
  /**
   * @remarks
   * The file URI.
   * 
   * The OSS address format is oss://${Bucket}/${Object}, where `${Bucket}` is the name of the OSS bucket that resides in the same region as the current project, and `${Object}` is the full path of the file including the file name extension.
   * 
   * The PDS address format is pds://domains/${domain}/drives/${drive}/files/${file}/revisions/${revision}.
   * 
   * @example
   * oss://test-bucket/test-object.jpg
   */
  URI?: string;
  /**
   * @remarks
   * The timestamp when the metadata was modified, in the RFC3339Nano format.
   * 
   * @example
   * 2021-06-29T14:50:13.011643661+08:00
   */
  updateTime?: string;
  /**
   * @remarks
   * The height of the video frame, in pixels.
   * 
   * @example
   * 1920
   */
  videoHeight?: number;
  /**
   * @remarks
   * The list of video streams.
   */
  videoStreams?: VideoStream[];
  /**
   * @remarks
   * The width of the video frame, in pixels.
   * 
   * @example
   * 1080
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

