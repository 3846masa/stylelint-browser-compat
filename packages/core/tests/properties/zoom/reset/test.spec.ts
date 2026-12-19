import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 162' }],
  reject: [
    {
      code: stripIndent`
        #id {
          zoom: reset(1px);
        }
      `,
      column: 9,
      endColumn: 19,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.zoom.reset',
        '"reset()" function specified as zoom',
        'Firefox 162',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/zoom',
      ),
    },
  ],
});
