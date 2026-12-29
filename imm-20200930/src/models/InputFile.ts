// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Address } from "./Address";
import { Label } from "./Label";


export class InputFileFigures extends $dara.Model {
  /**
   * @remarks
   * The ID of the figure cluster. This includes the following reserved special cluster ID names:
   * 
   * - figure-cluster-id-independent: The face does not have a suitable group at the moment. When new images are added to the dataset and face clustering is performed, this face may be assigned to a group.
   * 
   * - figure-cluster-id-unavailable: The face has not been clustered yet. That is, face clustering has not been performed after new images are added to the dataset.
   * 
   * @example
   * Cluster-dbe72fec-b84c-4ab6-885b-3678e64****
   */
  figureClusterId?: string;
  /**
   * @remarks
   * The ID of the figure object.
   * 
   * @example
   * 2cb3c51e-b406-4b0c-af1b-897d88e1****
   */
  figureId?: string;
  /**
   * @remarks
   * The figure type. Set this field to the fixed value `face`.
   * 
   * @example
   * face
   */
  figureType?: string;
  static names(): { [key: string]: string } {
    return {
      figureClusterId: 'FigureClusterId',
      figureId: 'FigureId',
      figureType: 'FigureType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      figureClusterId: 'string',
      figureId: 'string',
      figureType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class InputFile extends $dara.Model {
  /**
   * @remarks
   * The list of address information.
   * >Notice: This field takes effect only for the UpdateFileMeta and BatchUpdateFileMeta operations.</notice>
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
   * The composer.
   * 
   * @example
   * Jane
   */
  composer?: string;
  /**
   * @remarks
   * Optional. Leave this field empty in most cases. The content type (MIME type) of the file.
   * 
   * @example
   * image/jpeg
   */
  contentType?: string;
  /**
   * @remarks
   * Optional. The custom ID of the file. After the file is indexed into the dataset, this ID is stored as an attribute of the row metadata to associate and map the file with your business system. You can specify this value based on your business requirements, such as associating a URI with an ID in your system. Specify a globally unique value.
   * 
   * During queries, this field supports prefix queries and sorting. For more information, see [Supported fields and operators](https://help.aliyun.com/document_detail/2743991.html).
   * 
   * @example
   * member-image-id-0001
   */
  customId?: string;
  /**
   * @remarks
   * Optional. The list of custom labels for the file. This field stores custom key names and key-value pairs for your business. You can use these labels as filters during queries. For more information, see [Supported fields and operators](https://help.aliyun.com/document_detail/2743991.html).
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
   * Optional. The list of figures to be updated. This field is used to remove a figure from a figure group or modify a figure group. For more information, see [Face clustering](https://help.aliyun.com/document_detail/477175.html).
   * >Notice: This field takes effect only for the UpdateFileMeta and BatchUpdateFileMeta operations.</notice>
   */
  figures?: InputFileFigures[];
  /**
   * @remarks
   * Optional. Leave this field empty in most cases. The hash value of the file. This field is required only when the URI is a PDS URI.
   * 
   * @example
   * 1d9c280a7c4f67f7ef873e28449dbe17
   */
  fileHash?: string;
  /**
   * @remarks
   * The list of intelligent labels.
   * >Notice: This field takes effect only for the UpdateFileMeta and BatchUpdateFileMeta operations.</notice>
   */
  labels?: Label[];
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
   * Optional. Leave this field empty in most cases. The media type of the file.
   * 
   * @example
   * image
   */
  mediaType?: string;
  /**
   * @remarks
   * Optional. Leave this field empty in most cases. The path of the OSS file. This field is optional only when the URI is a PDS URI.
   * 
   * @example
   * oss://test-bucket/test-object.jpg
   */
  OSSURI?: string;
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
   * The title of the file.
   * 
   * @example
   * test
   */
  title?: string;
  /**
   * @remarks
   * Required. The URI of the file object to be indexed or whose metadata is to be updated in the current request. OSS and PDS URIs are supported.
   * 
   * The format of an OSS URI is `oss://${Bucket}/${Object}`, where `${Bucket}` is the name of the OSS bucket that resides in the same region as the current project, and `${Object}` is the full path of the file including the file name extension.
   * 
   * The format of a PDS URI is `pds://domains/${domain}/drives/${drive}/files/${file}/revisions/${revision}`.
   * 
   * >Notice: URIs that start with `HTTP` are not supported.</notice>
   * 
   * @example
   * oss://test-bucket/test-object
   */
  URI?: string;
  static names(): { [key: string]: string } {
    return {
      addresses: 'Addresses',
      album: 'Album',
      albumArtist: 'AlbumArtist',
      artist: 'Artist',
      composer: 'Composer',
      contentType: 'ContentType',
      customId: 'CustomId',
      customLabels: 'CustomLabels',
      figures: 'Figures',
      fileHash: 'FileHash',
      labels: 'Labels',
      latLong: 'LatLong',
      mediaType: 'MediaType',
      OSSURI: 'OSSURI',
      performer: 'Performer',
      produceTime: 'ProduceTime',
      title: 'Title',
      URI: 'URI',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addresses: { 'type': 'array', 'itemType': Address },
      album: 'string',
      albumArtist: 'string',
      artist: 'string',
      composer: 'string',
      contentType: 'string',
      customId: 'string',
      customLabels: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      figures: { 'type': 'array', 'itemType': InputFileFigures },
      fileHash: 'string',
      labels: { 'type': 'array', 'itemType': Label },
      latLong: 'string',
      mediaType: 'string',
      OSSURI: 'string',
      performer: 'string',
      produceTime: 'string',
      title: 'string',
      URI: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.addresses)) {
      $dara.Model.validateArray(this.addresses);
    }
    if(this.customLabels) {
      $dara.Model.validateMap(this.customLabels);
    }
    if(Array.isArray(this.figures)) {
      $dara.Model.validateArray(this.figures);
    }
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

