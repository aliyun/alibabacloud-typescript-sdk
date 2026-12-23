// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Address } from "./Address";
import { Label } from "./Label";


export class InputFileFigures extends $dara.Model {
  /**
   * @remarks
   * FigureClusterId
   * 
   * @example
   * Cluster-dbe72fec-b84c-4ab6-885b-3678e64****
   */
  figureClusterId?: string;
  /**
   * @remarks
   * FigureId
   * 
   * @example
   * 2cb3c51e-b406-4b0c-af1b-897d88e1****
   */
  figureId?: string;
  /**
   * @remarks
   * FigureType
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
   * Addresses
   */
  addresses?: Address[];
  /**
   * @remarks
   * Album
   * 
   * @example
   * FirstAlbum
   */
  album?: string;
  /**
   * @remarks
   * AlbumArtist
   * 
   * @example
   * Jane
   */
  albumArtist?: string;
  /**
   * @remarks
   * Artist
   * 
   * @example
   * Jane
   */
  artist?: string;
  /**
   * @remarks
   * Composer
   * 
   * @example
   * Jane
   */
  composer?: string;
  /**
   * @remarks
   * ContentType
   * 
   * @example
   * image/jpeg
   */
  contentType?: string;
  /**
   * @remarks
   * CustomId
   * 
   * @example
   * member-image-id-0001
   */
  customId?: string;
  /**
   * @remarks
   * CustomLabels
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
   * Figures
   */
  figures?: InputFileFigures[];
  /**
   * @remarks
   * FileHash
   * 
   * @example
   * 1d9c280a7c4f67f7ef873e28449dbe17
   */
  fileHash?: string;
  /**
   * @remarks
   * Labels
   */
  labels?: Label[];
  /**
   * @remarks
   * LatLong
   * 
   * @example
   * 30.134390,120.074997
   */
  latLong?: string;
  /**
   * @remarks
   * MediaType
   * 
   * @example
   * image
   */
  mediaType?: string;
  /**
   * @remarks
   * OSSURI
   * 
   * @example
   * oss://test-bucket/test-object.jpg
   */
  OSSURI?: string;
  /**
   * @remarks
   * Performer
   * 
   * @example
   * Jane
   */
  performer?: string;
  /**
   * @remarks
   * ProduceTime
   * 
   * @example
   * 2021-06-29T14:50:13.011643661+08:00
   */
  produceTime?: string;
  /**
   * @remarks
   * Title
   * 
   * @example
   * test
   */
  title?: string;
  /**
   * @remarks
   * URI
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

