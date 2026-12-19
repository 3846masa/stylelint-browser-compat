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
        features: ['properties', 'properties.animation-direction'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { animation-direction: normal; }
      `,
      line: 1,
      column: 28,
      endLine: 1,
      endColumn: 34,
      message: messages.rejected(
        'properties.animation-direction.normal',
        '"normal" value specified as animation-direction',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-direction',
        '',
      ),
    },
  ],
});
