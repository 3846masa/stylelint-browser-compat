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
        features: ['properties.scroll-snap-type'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-snap-type: pair;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.scroll-snap-type.pair',
        '"pair" value specified as scroll-snap-type',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type',
      ),
    },
  ],
});
