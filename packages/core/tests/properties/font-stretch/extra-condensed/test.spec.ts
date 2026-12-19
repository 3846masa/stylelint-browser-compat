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
        features: ['properties.font-stretch'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-stretch: extra-condensed;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.font-stretch.extra-condensed',
        '"extra-condensed" value specified as font-stretch',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-stretch',
      ),
    },
  ],
});
