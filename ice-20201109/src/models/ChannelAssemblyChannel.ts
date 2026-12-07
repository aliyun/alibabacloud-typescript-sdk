// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChannelAssemblyChannelOutPutConfigList extends $dara.Model {
  /**
   * @remarks
   * The name of the channel.
   * 
   * @example
   * MyChannel
   */
  channelName?: string;
  /**
   * @remarks
   * The output format.
   * 
   * @example
   * hls
   */
  format?: string;
  /**
   * @remarks
   * The name of the manifest.
   * 
   * @example
   * index1
   */
  manifestName?: string;
  /**
   * @remarks
   * The manifest settings.
   * 
   * @example
   * {"WindowDuration": 60,"AdMarkType":"Daterange"}
   */
  manifestSettings?: string;
  /**
   * @remarks
   * The playback URL.
   * 
   * @example
   * https://xxxxx.com/xxx.m3u8
   */
  playbackUrl?: string;
  /**
   * @remarks
   * The name of the source group.
   * 
   * @example
   * group1
   */
  sourceGroupName?: string;
  static names(): { [key: string]: string } {
    return {
      channelName: 'ChannelName',
      format: 'Format',
      manifestName: 'ManifestName',
      manifestSettings: 'ManifestSettings',
      playbackUrl: 'PlaybackUrl',
      sourceGroupName: 'SourceGroupName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelName: 'string',
      format: 'string',
      manifestName: 'string',
      manifestSettings: 'string',
      playbackUrl: 'string',
      sourceGroupName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChannelAssemblyChannel extends $dara.Model {
  /**
   * @remarks
   * Specifies whether access control is enabled.
   * 
   * @example
   * true
   */
  accessPolicy?: boolean;
  /**
   * @remarks
   * The playback token of the channel.
   * 
   * @example
   * exampleAccessToken001
   */
  accessToken?: string;
  /**
   * @remarks
   * The ARN of the resource.
   * 
   * @example
   * acs:ims:mediaweaver:<regionId>:<userId>:channel/myChannel
   */
  arn?: string;
  /**
   * @remarks
   * The name of the channel.
   * 
   * @example
   * MyChannel
   */
  channelName?: string;
  /**
   * @remarks
   * The tier of the channel.
   * 
   * @example
   * basic
   */
  channelTier?: string;
  /**
   * @remarks
   * The name of the filler source location.
   * 
   * @example
   * MySourceLocation
   */
  fillerSourceLocationName?: string;
  /**
   * @remarks
   * The name of the filler source.
   * 
   * @example
   * MySource
   */
  fillerSourceName?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2024-01-15T03:44:16Z
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The modification time.
   * 
   * @example
   * 2024-09-01T10:09Z
   */
  gmtModified?: string;
  /**
   * @remarks
   * The output configurations of the channel.
   */
  outPutConfigList?: ChannelAssemblyChannelOutPutConfigList[];
  /**
   * @remarks
   * The playback mode.
   * 
   * @example
   * loop
   */
  playbackMode?: string;
  /**
   * @remarks
   * The status of the channel.
   * 
   * @example
   * 0
   */
  state?: number;
  static names(): { [key: string]: string } {
    return {
      accessPolicy: 'AccessPolicy',
      accessToken: 'AccessToken',
      arn: 'Arn',
      channelName: 'ChannelName',
      channelTier: 'ChannelTier',
      fillerSourceLocationName: 'FillerSourceLocationName',
      fillerSourceName: 'FillerSourceName',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      outPutConfigList: 'OutPutConfigList',
      playbackMode: 'PlaybackMode',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessPolicy: 'boolean',
      accessToken: 'string',
      arn: 'string',
      channelName: 'string',
      channelTier: 'string',
      fillerSourceLocationName: 'string',
      fillerSourceName: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      outPutConfigList: { 'type': 'array', 'itemType': ChannelAssemblyChannelOutPutConfigList },
      playbackMode: 'string',
      state: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.outPutConfigList)) {
      $dara.Model.validateArray(this.outPutConfigList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

