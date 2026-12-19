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
          font-stretch: semi-expanded;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.font-stretch.semi-expanded',
        '"semi-expanded" value specified as font-stretch',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-stretch',
      ),
    },
  ],
});
