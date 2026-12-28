// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChannelOutPutConfigList extends $dara.Model {
  /**
   * @remarks
   * The channel name.
   * 
   * @example
   * MyChannel
   */
  channelName?: string;
  /**
   * @remarks
   * The format.
   * 
   * @example
   * hls
   */
  format?: string;
  /**
   * @remarks
   * The manifest name.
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
   * The source group name.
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

export class Channel extends $dara.Model {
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
   * The authentication token for channel playback.
   * This field takes effect when access control is enabled (AccessPolicy is set to **true**). The token carried in the playback request must exactly match this field. Otherwise, authentication fails. If AccessPolicy is set to **false**, no validation is performed.
   * Limits: The value cannot be empty. It supports only uppercase and lowercase letters, digits, and the following characters: - . : + @ = % _. The length cannot exceed 64 characters.
   * 
   * @example
   * token-xxxxx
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
   * The channel name.
   * 
   * @example
   * MyChannel
   */
  channelName?: string;
  /**
   * @remarks
   * The channel tier.
   * 
   * @example
   * basic
   */
  channelTier?: string;
  /**
   * @remarks
   * The filler source location name.
   * 
   * @example
   * MySourceLocation
   */
  fillerSourceLocationName?: string;
  /**
   * @remarks
   * The filler source name.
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
   * The modification date.
   * 
   * @example
   * 2024-09-01T10:09Z
   */
  gmtModified?: string;
  /**
   * @remarks
   * The output configuration list.
   */
  outPutConfigList?: ChannelOutPutConfigList[];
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
   * The channel state.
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
      outPutConfigList: { 'type': 'array', 'itemType': ChannelOutPutConfigList },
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

