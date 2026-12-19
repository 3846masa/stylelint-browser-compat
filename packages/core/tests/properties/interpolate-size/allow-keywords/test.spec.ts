/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.interpolate-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          interpolate-size: allow-keywords;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.interpolate-size.allow-keywords',
        '"allow-keywords" value specified as interpolate-size',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/interpolate-size',
      ),
    },
  ],
});
