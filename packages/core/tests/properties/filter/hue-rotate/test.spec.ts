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
        features: ['properties.filter'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          filter: hue-rotate;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.filter.hue-rotate',
        '"hue-rotate" value specified as filter',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/filter',
      ),
    },
  ],
});
